const apiKey = 'reqres-free-v1';
function fetchUser(value) {
    (async () => {
        try {
            const response = await fetch('https://reqres.in/api/users?delay=1', {
                method: 'GET',
                headers: {
                    'x-api-key': value
                }
            });
            const data = await response.json();
            await new Promise(resolve => setTimeout(resolve, 1000));
            let names = await data.data.map(user => {
                return user.first_name + ' ' + user.last_name;
            });
            for (let name of names) {
                console.log(name);
            }
            console.log("Done.");
        } catch (error) {
            const errorMsg = document.createElement('div');
            errorMsg.textContent = 'No users';
            document.body.appendChild(errorMsg);
        }
        finally {
            loadElem.style.display='none';
        }
    })();
}


const loadElem = document.getElementById('loading');
function loading(){
    loadElem.style.display='block';
    console.log("Fetching users...");
}

document.getElementById('right-button').addEventListener('click', () => {
    loading();
    fetchUser(apiKey);
});
document.getElementById('wrong-button').addEventListener('click', () => {
    loading();
    fetchUser('');
});