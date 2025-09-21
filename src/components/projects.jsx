import ListComponent from "./ListComponent.jsx";
import p1 from "../assets/EduAi.jpeg";
import p2 from "../assets/Port.jpeg";
import p3 from "../assets/Car.png"; 

const data = [
  {
    imagePath: p1,
    title: "EduAI (LMS Assistant)",
    text:
      "Helps students navigate Luminate. Includes SRS, use cases, class diagrams, and state diagrams.",
  },
  {
    imagePath: p2,
    title: "Portfolio Website",
    text:
      "Personal portfolio built with React and Vite, showcasing projects, services, and contact info.",
  },
  {
    imagePath: p3,
    title: "Car Dealership System",
    text:
      "C# OOP console project for inventory, sales, and customers using inheritance and file I/O.",
  },
];

export default function Projects() {
  return (
    <section className="content">
      <h2>Projects</h2>
      <ListComponent items={data} />
    </section>
  );
}
