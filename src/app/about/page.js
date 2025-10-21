export default function About() {
  const student = {
    id: "92410897", // 본인 학번으로 변경하세요
    name: "정연서", // 본인 이름으로 변경하세요
    major: "정보보호학과", // 본인 전공으로 변경하세요
    year: "2학년", // 필요 시 변경
    interests: ["웹 개발", "데이터 분석", "금융 시스템"],
  };

  return (
    <section className="about-section">
      <h2 className="about-title">자기소개</h2>

      <div className="about-profile">
        <div className="about-info">
          <p>
            <strong>학번:</strong> {student.id}
          </p>
          <p>
            <strong>이름:</strong> {student.name}
          </p>
          <p>
            <strong>전공:</strong> {student.major} · {student.year}
          </p>
        </div>
      </div>

      <p className="about-text">
        안녕하세요! {student.name}입니다. 현재 {student.major}를 전공하고
        있으며, 학교 생활에서는 실습과 프로젝트를 통해 실무 감각을 기르는 것을
        목표로 하고 있습니다. 관심 분야는 {student.interests.join(", ")}이며, 팀
        프로젝트와 코드 리뷰를 통해 빠르게 배우고 성장하는 중입니다.
      </p>

      <div className="about-highlight">
        <p>
          🎓 <strong>포인트</strong> — 새로운 기술을 직접 써보며 배우는 것을
          좋아합니다. 실습 중심의 과제와 협업에 적극적으로 참여합니다.
        </p>
      </div>
    </section>
  );
}
