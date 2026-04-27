import "./frontend.css";

export default function App() {
  return (
  <div className="page">
  <div className="bg-glow"></div>

  <div className="container">

    {/* Hero */}
    <div className="hero">
      <p className="hero-tag">AI ENGINEER ROADMAP</p>

      <h1 className="hero-title">
        Build intelligent systems{" "}
        <span className="gradient-text">with AI</span>
      </h1>

      <p className="hero-sub">
        Learn how to design, train, and deploy AI models to solve real-world problems
      </p>
    </div>

    {/* Sections */}
    <div className="sections">

      <Card title="📘 Description">
        AI engineering focuses on building systems that can learn, reason, and make decisions.
        It involves machine learning, deep learning, and deploying models into real-world applications.
      </Card>

      <Card title="🛠 Tech Stack">
        <ul>
          <li>Python (core language)</li>
          <li>NumPy, Pandas</li>
          <li>Machine Learning (Scikit-learn)</li>
          <li>Deep Learning (TensorFlow / PyTorch)</li>
          <li>Data Visualization (Matplotlib, Seaborn)</li>
          <li>APIs & Deployment (FastAPI, Flask)</li>
        </ul>
      </Card>

      <Card title="🗺 Roadmap">
        <ol>
          <li>Learn Python fundamentals</li>
          <li>Understand math (Linear Algebra, Probability, Statistics)</li>
          <li>Learn data handling (NumPy, Pandas)</li>
          <li>Study Machine Learning concepts</li>
          <li>Learn Deep Learning (Neural Networks)</li>
          <li>Work on real AI projects</li>
          <li>Deploy models using APIs</li>
        </ol>
      </Card>

      <Card title="🚀 Future Scope">
        <ul>
          <li>AI Engineer</li>
          <li>Machine Learning Engineer</li>
          <li>Data Scientist</li>
          <li>Research Engineer</li>
        </ul>
      </Card>

    </div>
  </div>
</div>
  );
}


/* ✅ Card Component */
function Card({ title, children }) {
  return (
    <div className="card-wrapper">
      <div className="card">
        <h2 className="card-title">{title}</h2>
        <div className="card-content">{children}</div>
      </div>
    </div>
  );
}
