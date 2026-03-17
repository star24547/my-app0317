function App() {
  const name = "장성혁";
  const age = 25;
  const major = "컴퓨터공학과";
  return (
    <div style={{ 
      padding: "20px", // 컨테이너 내부 여백
      border: "1px solid white", // 컨테이너 테두리
      width: "300px", // 컨테이너 너비
      }}>
      <h1>프로필</h1>
      <h2>{name}</h2>
      <p>나이: {age}</p>
      <p>전공: {major}</p>

      <h2>좋아하는 것</h2>
      <ul>
        <li>Game</li>
        <li>Music</li>
        <li>Exercise</li>
      </ul>
    </div>
  );
}
export default App;