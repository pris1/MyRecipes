import '../styles/CommunityRecipesFromAllUsers.css';

function CommunityRecipesFromAllUsers() {
  return (
    <div>
      <h1>Welcome to our community's recipes!</h1>
      <div>
        <label htmlFor="">Search</label>
        {/* <input type="" value="search" id="search" placeholder="Type recipe name or ingredient or rate" /> */}
      </div>
      <button className="button">Get API recipe</button>
      <button className="button">View</button>
      <button className="button">Edit</button>
      <button className="button">Delete</button>
    </div>
  );
}

export default CommunityRecipesFromAllUsers;
