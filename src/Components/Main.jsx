export default function Main() {
  return (
    <main>
      <div className="form">
        <label>
          {" "}
          Top Text
          <input type="text" name="topText" value="By Marvel Studios" />
        </label>
        <label>
          {" "}
          Botttom Text
          <input type="text" name="bottomText" value="In Studious May 21st" />
        </label>
        <button type="submit"> Get a movie poster</button>
      </div>
      <div className="meme">
        <img src="http://i.imgflip.com/1bij.jpg" alt="" />
        <span className="top">Top comment</span>
        <span className="bottom">Bottom comment</span>
      </div>
    </main>
  );
}
