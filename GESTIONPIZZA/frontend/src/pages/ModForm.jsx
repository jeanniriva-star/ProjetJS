<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CLIENTFORM</title>
    <link rel="stylesheet" href="global.css">
   
</head>
<body>
    <div class="form">
        <h1>MODIFIER LES CLIENTS</h1>
        <p>Vous pouvez modifier les clients ici </p>
        <form action="RechercheID.php" method="post">
            <label for="identifiant">Entrez votre identifiant</label>
            <input type="number" name="id_rech" ><br> <br> <br>
            <button type="submit" value="rechercher">RECHERCHER</button>

        </form>
        <form action="ModifierClient.php" method="post">
           
            <input type="number" hidden name="id" id="id"><br> <br> <br>

            <label for="nom">Entrez votre nom</label>
            <input type="text" name="nom" id="nom"><br> <br> <br>

            <label for="prenom">Entrez votre prenom</label>
            <input type="text" name="prenom" id="prenom"><br> <br> <br>

            <label for="telephone">Entrez votre telephone</label>
            <input type="number" name="tel" id="tel"><br> <br> <br>

            <label for="adresse">Entrez votre adresse</label>
            <input type="text" name="adr" id="adr"><br> <br> <br>

            <label for="CIN">Entrez votre CIN</label>
            <input type="number" name="cin" id="cin"><br> <br> <br>

            <label for="sexe">Entrez votre sexe</label>
            <input type="radio" name="sexe" value="M">Masculin 
            <input type="radio" name="sexe" value="F">Feminin <br><br>
            <button type="submit" name="action" value="modifier">MODIFIER</button>
            <button type="submit" name="action" value="supprimer">SUPPRIMER</button>


         
        </form>

    </div>
    <script>
        window.onload = function(){
            const urlparams = new URLSearchParams(window.location.search);

            const id= urlparams.get('id');
            const nom = urlparams.get('nom');
            const prenom = urlparams.get('prenom');
            const tel = urlparams.get('tel');
            const adresse = urlparams.get('adr');
            const cin = urlparams.get('cin');
            const sexe = urlparams.get('sexe');

            if(id) document.getElementById('id').value = id;
            if(nom) document.getElementById('nom').value = nom;
            if(prenom) document.getElementById('prenom').value = prenom;
            if(tel) document.getElementById('tel').value = tel;
            if(adresse) document.getElementById('adr').value = adresse;
            if(cin) document.getElementById('cin').value = cin;
            if(sexe) document.getElementById('sexe').value = sexe;
        }
    </script>
</body>
</html>