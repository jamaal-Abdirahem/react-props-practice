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
    // changed: THIS IS OLD WAY OF DOING IT
    // <div>
    //   <Profile
    //     name={"jamal"}
    //     description={
    //       "I am a passionate web developer in training, exploring modern technologies step by step."
    //     }
    //   />
    //   <Profile
    //     name={"Ali"}
    //     description={
    //       "I am a passionate web developer in training, exploring modern technologies step by step."
    //     }
    //   />
    // </div>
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
