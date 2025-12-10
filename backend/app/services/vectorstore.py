from sentence_transformers import SentenceTransformer
from qdrant_client import QdrantClient
from qdrant_client.http import models as rest


def  _get_model() -> SentenceTransformer:
    model_name = "sentence-transformers/all-MiniLM-L6-v2"
    model = SentenceTransformer(model_name)
    return model

def get_client() -> QdrantClient:
    client = QdrantClient(
        url="http://localhost:6333",
        api_key=None
    )
    return client

def collection_name(paper_id: int) -> str:
    return f"paper_{paper_id}"

def ingest_document():
    pass

def query():
    pass

def delete_collection():
    pass