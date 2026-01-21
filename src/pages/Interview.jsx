export default function Interview() {
  const resources = [
    {
      id: 1,
      title: "JAVASCRIPT NOTES",
      type: "PDF",
      file: "/pdfs/JAVASCRIPT NOTES.pdf",
    },
    {
      id: 2,
      title: "DSA Notes",
      type: "PDF",
      file: "/pdfs/dsa.pdf",
    },
    {
      id: 3,
      title: "Java Notes",
      type: "PDF",
      file: "/pdfs/java.pdf",
    },
    {
      id: 4,
      title: "DBMS NOTES",
      type: "PDF",
      file: "/pdfs/DBMS.pdf",
    },
    {
      id: 5,
      title: "C++ Notes",
      type: "PDF",
      file: "/pdfs/C++.pdf",
    },
    {
      id: 6,
      title: "Python Notes",
      type: "PDF",
      file: "/pdfs/python.pdf",
    },
    {
      id: 7,
      title: "HTML Notes",
      type: "PDF",
      file: "/pdfs/html.pdf",
    },
    {
      id: 8,
      title: "css Notes",
      type: "PDF",
      file: "/pdfs/css.pdf",
    },
  ];

  return (
    <div className="page">
      <h2 className="page-title">Interview Preparation</h2>

      <div className="interview-grid">
        {resources.map((res) => (
          <div key={res.id} className="interview-card">
            <h3>{res.title}</h3>
            <p>Format: {res.type}</p>

            <a
              href={res.file}
              target="_blank"
              rel="noopener noreferrer"
              className="view-btn"
            >
              View PDF
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
