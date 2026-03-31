from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from . import models, schemas, database

# Create tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="StockPulse API")

# Dependency
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def read_root():
    return {"message": "StockPulse AI Backend is Online!"}

# --- THE NEW CRUD ENDPOINTS ---

# 1. CREATE a Product (POST)
@app.post("/products/", response_model=schemas.Product)
def create_product(product: schemas.ProductCreate, db: Session = Depends(get_db)):
    # Create the database object
    db_product = models.Product(**product.model_dump())
    # Add it to the session and save (commit) it
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

# 2. READ all Products (GET)
@app.get("/products/", response_model=list[schemas.Product])
def read_products(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    # Fetch all products from the database
    products = db.query(models.Product).offset(skip).limit(limit).all()
    return products