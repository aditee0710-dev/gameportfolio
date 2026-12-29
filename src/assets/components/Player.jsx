// function Player({ position, preview = false }) {
//   const style = preview
//     ? {}
//     : {
//         transform: `translate(${position.x}px, ${position.y}px)`
//       };

//   return (
//     <div className={`player ${preview ? 'preview-player' : ''}`} style={style}>
//       <div className="player-head" />
//       <div className="player-body" />
//       <div className="player-shadow" />
//     </div>
//   );
// }

// export default Player;
function Player({ position = { x: 0, y: 0 }, preview = false }) {
  const style = preview
    ? {}
    : {
        transform: `translate(${position.x}px, ${position.y}px)`
      };


  
  return (
    <div className={`player ${preview ? "preview-player" : ""}`} style={style}>
      <div className="player-head"></div>
      <div className="player-body"></div>
      <div className="player-shadow"></div>
    </div>
  );
}

export default Player;
