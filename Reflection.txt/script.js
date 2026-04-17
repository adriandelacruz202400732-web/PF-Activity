const loadBtn = document.getElementById("loadBtn");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const usersContainer = document.getElementById("usersContainer");


let users = [];
async function fetchUsers() {
    
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    
  
    const data = await response.json();
    

    return data;
}
function createUserCard(user) {
    
    const card = document.createElement("div");
    card.className = "user-card";
    
    
    card.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
    `;
    
    return card;
}
function renderUsers(userList) {
    
    usersContainer.innerHTML = "";
    
   
    userList.forEach(user => {
        const card = createUserCard(user);
        usersContainer.appendChild(card);
    });
}
loadBtn.addEventListener("click", async () => {
   
    errorDiv.classList.add("hidden");
    usersContainer.innerHTML = "";
    

    loadingDiv.classList.remove("hidden");
    loadBtn.disabled = true;
    loadBtn.textContent = "Loading...";
    
    try {
       
        users = await fetchUsers();
        
    
        renderUsers(users);
        
    } catch (error) {
        
        errorDiv.textContent = "Error: Could not load users. Please try again.";
        errorDiv.classList.remove("hidden");
        console.log("Error:", error);
        
    } finally {

        loadingDiv.classList.add("hidden");
        loadBtn.disabled = false;
        loadBtn.textContent = "Load Users";
    }
});
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
   
    const filtered = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm)
    );
    

    renderUsers(filtered);
});

const refreshBtn = document.getElementById("refreshBtn");


async function handleLoadAction() {
    errorDiv.classList.add("hidden");
    usersContainer.innerHTML = "";
    loadingDiv.classList.remove("hidden");
    
  
    loadBtn.disabled = true;
    refreshBtn.disabled = true;

    try {
        users = await fetchUsers();
        renderUsers(users);
        
      
        refreshBtn.classList.remove("hidden");
        loadBtn.classList.add("hidden"); 
    } catch (error) {
        errorDiv.textContent = "Error: Could not load users.";
        errorDiv.classList.remove("hidden");
    } finally {
        loadingDiv.classList.add("hidden");
        loadBtn.disabled = false;
        refreshBtn.disabled = false;
    }
}


loadBtn.addEventListener("click", handleLoadAction);
refreshBtn.addEventListener("click", handleLoadAction);