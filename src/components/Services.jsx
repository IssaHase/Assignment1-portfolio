import ListComponent from "./ListComponent.jsx";
import s1 from "../assets/frontend.jpeg";
import s2 from "../assets/backend.png";
import s3 from "../assets/Mobile.jpg";

const data = [
  { imagePath: s1, title: "Front-End Development", text: "React, JavaScript, and CSS" },
  { imagePath: s2, title: "Back-End Logic", text: "C# Console Apps, LINQ, File I/O" },
  { imagePath: s3, title: "Mobile App Development", text: "UI/UX and Prototyping" },
];

export default function Services() {
  return (
    <section className="content">
      <h2>Services</h2>
      <ListComponent items={data} />
    </section>
  );
}
