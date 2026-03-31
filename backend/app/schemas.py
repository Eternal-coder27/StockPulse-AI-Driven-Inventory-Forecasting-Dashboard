from pydantic import BaseModel
from datetime import datetime

# --- PRODUCT SCHEMAS ---
class ProductBase(BaseModel):
    name: str
    category: str
    price: float
    current_stock: int

# Schema for creating a product (what the user sends)
class ProductCreate(ProductBase):
    pass

# Schema for reading a product (what the API returns, including the DB ID)
class Product(ProductBase):
    id: int

    class Config:
        from_attributes = True

# --- SALE SCHEMAS ---
class SaleBase(BaseModel):
    quantity: int

class SaleCreate(SaleBase):
    product_id: int

class Sale(SaleBase):
    id: int
    product_id: int
    sale_date: datetime

    class Config:
        from_attributes = True