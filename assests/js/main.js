const xhr = new XMLHttpRequest();
xhr.open("GET", "https://forkify-api.herokuapp.com/api/search?q=pizza");
xhr.send();

xhr.onreadystatechange = function () {
    if (xhr.readyState == 4) {
        const response = JSON.parse(xhr.responseText);
        const count = response.count;
        const data = response.recipes;
        const result = data.map((recipes) => {
            return `
            <div div class='col-sm-12 text-center d-flex align-items-center justify-content-center p-4' >
                <div class='recipe'>
                    <h3>${recipes.title}</h3>
                    <img src='${recipes.image_url}'/>
                </div>

            </div>
            `
        }).join('');
        document.querySelector(".posts .row").innerHTML=result;
        console.log(result);
    }
}