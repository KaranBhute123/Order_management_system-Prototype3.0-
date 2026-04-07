"""
Smart Kitchen Load Balancer
Intelligent order distribution across multiple kitchens
Handles capacity management, load balancing, and order splitting
"""

import logging
from typing import Dict, List, Optional
from datetime import datetime
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from enum import Enum

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/kitchen", tags=["Kitchen Load Balancer"])


class KitchenStatus(str, Enum):
    ACTIVE = "active"
    BUSY = "busy"
    MAINTENANCE = "maintenance"
    OFFLINE = "offline"


class KitchenInfo(BaseModel):
    kitchen_id: str
    name: str
    location: str
    max_capacity: int  # items per hour
    current_load: int  # current items being prepared
    status: KitchenStatus
    specialties: List[str]  # ["pizza", "pasta", "biryani"]
    avg_prep_time: int  # minutes


class KitchenLoadBalancer:
    """Advanced load balancing algorithm"""
    
    def __init__(self):
        self.kitchens = {}
        self.load_weights = {
            "capacity_utilization": 0.4,  # How full is kitchen
            "prep_time": 0.3,  # Average prep time
            "specialties": 0.2,  # Matches order items
            "distance_from_delivery": 0.1  # Geographic proximity
        }
    
    async def get_all_kitchens(self) -> List[KitchenInfo]:
        """Fetch all active kitchens"""
        try:
            # TODO: Query from database
            kitchens = [
                {
                    "kitchen_id": "K1",
                    "name": "Main Kitchen",
                    "location": "Downtown",
                    "max_capacity": 200,
                    "current_load": 80,
                    "status": "active",
                    "specialties": ["biryani", "curries", "dosa"],
                    "avg_prep_time": 30
                },
                {
                    "kitchen_id": "K2",
                    "name": "North Kitchen",
                    "location": "North Zone",
                    "max_capacity": 150,
                    "current_load": 60,
                    "status": "active",
                    "specialties": ["pizza", "pasta", "breads"],
                    "avg_prep_time": 20
                },
                {
                    "kitchen_id": "K3",
                    "name": "South Kitchen",
                    "location": "South Zone",
                    "max_capacity": 180,
                    "current_load": 120,
                    "status": "busy",
                    "specialties": ["dosas", "idlis", "north-indian"],
                    "avg_prep_time": 25
                }
            ]
            return kitchens
        except Exception as e:
            logger.error(f"Error fetching kitchens: {str(e)}")
            return []
    
    def calculate_load_score(self, kitchen: Dict, order_items: List[str]) -> float:
        """
        Calculate load score for a kitchen (0-100, lower is better)
        
        Considers:
        - Current capacity utilization
        - Specialties match
        - Prep time
        - Geographic distance
        """
        try:
            scores = {}
            
            # 1. Capacity utilization score (0-100, lower is better)
            capacity_used = kitchen["current_load"] / kitchen["max_capacity"]
            scores["capacity"] = capacity_used * 100
            
            # 2. Prep time score (normalize to 0-100)
            # Lower prep time = lower score = preferred
            scores["prep_time"] = (kitchen["avg_prep_time"] / 60) * 100  # Assume max 60 min
            
            # 3. Specialty match score (0-100, higher is better)
            # Count how many order items match kitchen specialties
            specialty_matches = sum(1 for item in order_items if item.lower() in [s.lower() for s in kitchen["specialties"]])
            specialty_score = (specialty_matches / len(order_items)) * 100 if order_items else 50
            scores["specialties"] = 100 - specialty_score  # Invert (lower is better)
            
            # 4. Status penalty
            status_penalty = {
                "active": 0,
                "busy": 20,
                "maintenance": 100,
                "offline": 100
            }
            scores["status"] = status_penalty.get(kitchen["status"], 50)
            
            # Calculate weighted score
            final_score = (
                self.load_weights["capacity_utilization"] * scores["capacity"] +
                self.load_weights["prep_time"] * scores["prep_time"] +
                self.load_weights["specialties"] * scores["specialties"] +
                self.load_weights["distance_from_delivery"] * scores["status"]
            )
            
            logger.debug(f"Kitchen {kitchen['kitchen_id']} score: {final_score:.2f}")
            
            return final_score
            
        except Exception as e:
            logger.error(f"Error calculating score: {str(e)}")
            return 100  # Use as fallback (worst score)
    
    async def select_best_kitchen(self, order_items: List[Dict]) -> Optional[str]:
        """
        Select the best kitchen for an order
        Returns kitchen_id of best fit
        """
        try:
            kitchens = await self.get_all_kitchens()
            
            if not kitchens:
                logger.warning("No active kitchens available")
                return None
            
            # Extract item names for specialty matching
            item_names = [item.get("name", "") for item in order_items]
            
            # Score all kitchens
            kitchen_scores = []
            for kitchen in kitchens:
                if kitchen["status"] in ["offline", "maintenance"]:
                    continue
                
                score = self.calculate_load_score(kitchen, item_names)
                kitchen_scores.append({
                    "kitchen_id": kitchen["kitchen_id"],
                    "kitchen_name": kitchen["name"],
                    "score": score,
                    "capacity_available": kitchen["max_capacity"] - kitchen["current_load"]
                })
            
            # Sort by score (lower is better)
            kitchen_scores.sort(key=lambda x: x["score"])
            
            if kitchen_scores:
                best_kitchen = kitchen_scores[0]
                logger.info(f"Selected kitchen: {best_kitchen['kitchen_id']} (score: {best_kitchen['score']:.2f})")
                return best_kitchen["kitchen_id"]
            
            return None
            
        except Exception as e:
            logger.error(f"Error selecting kitchen: {str(e)}")
            return None
    
    async def split_large_order(self, order_data: Dict, order_items: List[Dict]) -> List[Dict]:
        """
        Split large orders across multiple kitchens
        
        Returns list of sub-orders for different kitchens
        """
        try:
            kitchens = await self.get_all_kitchens()
            sub_orders = []
            remaining_items = order_items.copy()
            used_kitchens = set()
            
            logger.info(f"Splitting order {order_data.get('order_id')} with {len(order_items)} items")
            
            while remaining_items:
                # Find best kitchen for remaining items
                best_score = float('inf')
                best_kitchen = None
                
                for kitchen in kitchens:
                    if kitchen["kitchen_id"] in used_kitchens:
                        continue
                    if kitchen["status"] in ["offline", "maintenance"]:
                        continue
                    
                    available_capacity = kitchen["max_capacity"] - kitchen["current_load"]
                    remaining_items_count = sum(item.get("quantity", 1) for item in remaining_items)
                    
                    # Can this kitchen handle all remaining items?
                    can_handle_all = available_capacity >= remaining_items_count
                    
                    score = self.calculate_load_score(
                        kitchen,
                        [item.get("name", "") for item in remaining_items]
                    )
                    
                    if score < best_score:
                        best_score = score
                        best_kitchen = kitchen
                
                if not best_kitchen:
                    logger.warning("No suitable kitchen found for remaining items")
                    break
                
                # Calculate how many items this kitchen can take
                available_capacity = best_kitchen["max_capacity"] - best_kitchen["current_load"]
                items_for_this_kitchen = []
                items_quantity = 0
                
                for item in remaining_items:
                    if items_quantity + item.get("quantity", 1) <= available_capacity:
                        items_for_this_kitchen.append(item)
                        items_quantity += item.get("quantity", 1)
                    else:
                        break
                
                # Create sub-order
                sub_order = {
                    "sub_order_id": f"{order_data.get('order_id')}-{len(sub_orders) + 1}",
                    "original_order_id": order_data.get("order_id"),
                    "kitchen_id": best_kitchen["kitchen_id"],
                    "kitchen_name": best_kitchen["name"],
                    "items": items_for_this_kitchen,
                    "subtotal": sum(item.get("quantity", 1) * 250 for item in items_for_this_kitchen),  # TODO: Get actual prices
                    "estimated_prep_time": best_kitchen["avg_prep_time"],
                    "created_at": datetime.now().isoformat()
                }
                
                sub_orders.append(sub_order)
                used_kitchens.add(best_kitchen["kitchen_id"])
                
                # Remove handled items
                for item in items_for_this_kitchen:
                    remaining_items.remove(item)
            
            logger.info(f"Order split into {len(sub_orders)} sub-orders across {len(used_kitchens)} kitchens")
            return sub_orders
            
        except Exception as e:
            logger.error(f"Error splitting order: {str(e)}")
            return []
    
    async def update_kitchen_load(self, kitchen_id: str, items_count: int, operation: str = "add") -> Dict:
        """
        Update kitchen current load
        operation: "add" or "remove"
        """
        try:
            # TODO: Update kitchen load in database
            logger.info(f"Updated {kitchen_id} load, operation: {operation}, items: {items_count}")
            
            return {
                "kitchen_id": kitchen_id,
                "operation": operation,
                "items_changed": items_count,
                "updated_at": datetime.now().isoformat()
            }
        except Exception as e:
            logger.error(f"Error updating kitchen load: {str(e)}")
            return {"error": str(e)}


# Initialize
load_balancer = KitchenLoadBalancer()


# API Endpoints

@router.get("/kitchens")
async def get_all_kitchens():
    """Get all available kitchens with current status"""
    kitchens = await load_balancer.get_all_kitchens()
    return {
        "total_kitchens": len(kitchens),
        "kitchens": kitchens
    }


@router.post("/assign-best")
async def assign_to_best_kitchen(order_data: Dict, items: List[Dict]):
    """Assign order to best kitchen"""
    kitchen_id = await load_balancer.select_best_kitchen(items)
    
    if not kitchen_id:
        raise HTTPException(status_code=500, detail="No suitable kitchen available")
    
    return {
        "order_id": order_data.get("order_id"),
        "assigned_kitchen_id": kitchen_id,
        "assigned_at": datetime.now().isoformat()
    }


@router.post("/split-order")
async def split_large_order(order_data: Dict, items: List[Dict]):
    """Split large order across multiple kitchens"""
    sub_orders = await load_balancer.split_large_order(order_data, items)
    
    if not sub_orders:
        raise HTTPException(status_code=500, detail="Could not split order")
    
    return {
        "original_order_id": order_data.get("order_id"),
        "sub_orders_count": len(sub_orders),
        "sub_orders": sub_orders,
        "total_estimated_prep_time": max(s.get("estimated_prep_time", 0) for s in sub_orders)
    }


@router.post("/update-load/{kitchen_id}")
async def update_load(kitchen_id: str, items_count: int, operation: str = "add"):
    """Update kitchen load"""
    return await load_balancer.update_kitchen_load(kitchen_id, items_count, operation)


@router.get("/capacity-report")
async def get_capacity_report():
    """Get detailed capacity report for all kitchens"""
    kitchens = await load_balancer.get_all_kitchens()
    
    report = {
        "timestamp": datetime.now().isoformat(),
        "total_capacity": sum(k["max_capacity"] for k in kitchens),
        "current_load": sum(k["current_load"] for k in kitchens),
        "available_capacity": sum(k["max_capacity"] - k["current_load"] for k in kitchens),
        "utilization_percent": (sum(k["current_load"] for k in kitchens) / sum(k["max_capacity"] for k in kitchens)) * 100,
        "kitchens": [
            {
                "kitchen_id": k["kitchen_id"],
                "name": k["name"],
                "utilization": (k["current_load"] / k["max_capacity"]) * 100,
                "status": k["status"]
            }
            for k in kitchens
        ]
    }
    
    return report
