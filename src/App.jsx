import Profile from "./Profile";
function App() {
  const profiles = [
    {
      name: "jamal",
      description:
        "I am a passionate web developer in training, exploring modern technologies step by step.",
    },
    {
      name: "ali",
      description:
        "I am a passionate web developer in training, exploring modern technologies step by step.",
    },
  ];
  return (
    <div>
      {profiles.map((profile, index) => (
        <Profile
          key={index}
          name={profile.name}
          description={profile.description}
        />
      ))}
    </div>
  );
}

export default App;
