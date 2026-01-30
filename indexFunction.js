
const skills = [
  { icon: "devicon-cplusplus-plain colored", name: "C++" },
  { icon: "devicon-java-plain colored", name: "Java" },
  { icon: "devicon-csharp-plain colored", name: "C#" },
  { icon: "devicon-dotnetcore-plain colored", name: ".NET" },
  { icon: "devicon-javascript-plain colored", name: "JavaScript" },
  { icon: "devicon-html5-plain colored", name: "HTML" },
  { icon: "devicon-mysql-plain colored", name: "MySQL" },
  { icon: "devicon-azure-plain colored", name: "Azure" }
];

function showAllSkills() {
  const container = document.getElementById("skills-container");
  container.innerHTML = ""; // clear before inserting

  skills.forEach(skill => {
    container.innerHTML += `
      <div class="skill-item">
        <i class="${skill.icon}"></i>
        <p>${skill.name}</p>
      </div>
    `;
  });
  console.log("showAllSkills running...");
}

function makeArt() {
  const artContainer = document.getElementById("about-art");

  artContainer.innerHTML = `
    <blockquote style="font-style: italic; font-size: 1.2em; line-height: 1.6;">
      "Make art is make language, my dear,<br>
      language strange, truncated, frightful, deformed, dynamic,<br>
      flexible and clear like a river for those who have the<br>
      light within themselves."<br>
      <span style="font-weight: bold;">— Pablo de Rokha</span>
    </blockquote>
  `;
}

window.onload = () => {
  makeArt();
  showAllSkills();
};

console.log("JS file loaded!");


