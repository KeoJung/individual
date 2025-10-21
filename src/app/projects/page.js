export default function Projects() {
  const projects = [
    {
      title: "동계학술 대회 논문",
      desc: "산업제어망(ICS/SCADA) 기반 IDS의 해상 적용 가능성 검토에 대해서 논문을 짧게 썼습니다.",
    },
    {
      title: "K-조건 해커톤",
      desc: "AI기반 해상 통신 이상흐름 탐지 시스템 구축 제안",
    },
    {
      title: "정보보호정책제안공모전",
      desc: "디지털 항법장비 사이버보안 관리체계 구축 정책에 대해서 나갔습니다.",
    },
  ];

  return (
    <section className="projects-section">
      <h2 className="projects-title">Projects</h2>

      <ul className="projects-list">
        {projects.map((p, idx) => (
          <li key={idx} className="project-item">
            <strong className="project-title">{p.title}</strong>{" "}
            <span className="project-desc">{p.desc}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
