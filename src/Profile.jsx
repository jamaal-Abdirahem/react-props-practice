function Profile({ name, description }) {
  return (
    <div className="max-w-md text-center mx-auto m-20 border border-green-400 p-7  shadow-lg rounded-2xl cursor-pointer transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
      <h1 className="text-2xl font-bold capitalize mb-1">{name}</h1>
      <p className="text-[18px] italic">{description}</p>
    </div>
  );
}

export default Profile;
