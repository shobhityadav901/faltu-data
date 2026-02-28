
from flask import Flask, request
import os
from resume_parser import extract_text_from_resume
from recommender import JobRecommender

app = Flask(__name__)
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

model = JobRecommender()

@app.route("/", methods=["GET", "POST"])
def upload_resume():
    if request.method == "POST":
        file = request.files["resume"]
        path = os.path.join(UPLOAD_FOLDER, file.filename)
        file.save(path)

        resume_text = extract_text_from_resume(path)
        job = model.recommend_job(resume_text)

        return f"<h2>Recommended Job Role: {job}</h2>"

    return '''
        <h2>Upload Resume</h2>
        <form method="post" enctype="multipart/form-data">
            <input type="file" name="resume" required>
            <input type="submit">
        </form>
    '''

if __name__ == "__main__":
    app.run(debug=True)
