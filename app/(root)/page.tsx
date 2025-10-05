import Hello from "../components/hello";

export default function Home() {
  console.log("What a beautiful day!!");

  return (
    <div>
      <h1>Hello World</h1>
      <Hello />
    </div>
  );
}
