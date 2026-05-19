import MovieLogo from "/src/Images/Movielogo.jpg";

export default function Header() {
  return (
    <header className="header">
      <img src={MovieLogo} />
      <h1>MoviePosters</h1>
    </header>
  );
}
