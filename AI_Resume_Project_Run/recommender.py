
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

class JobRecommender:
    def __init__(self):
        self.jobs = pd.read_csv("jobs.csv")
        self.vectorizer = TfidfVectorizer(stop_words="english")
        self.job_vectors = self.vectorizer.fit_transform(self.jobs["description"])

    def recommend_job(self, resume_text):
        resume_vector = self.vectorizer.transform([resume_text])
        similarity = cosine_similarity(resume_vector, self.job_vectors)
        index = similarity.argmax()
        return self.jobs.iloc[index]["job_title"]
