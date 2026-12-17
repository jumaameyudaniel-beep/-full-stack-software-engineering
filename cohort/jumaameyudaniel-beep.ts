interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Juma Ameyu Daniel",
  location: "Kenya",
  goals: [
    "Become a skilled full-stack developer",
    "Improve my programming skills",
    "Build useful software applications",
    "Collaborate with other developers"
  ],
  githubUrl: "https://github.com/jumaameyudaniel-beep"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
