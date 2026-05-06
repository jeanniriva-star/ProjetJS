<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="global.css">
</head>
<body>
    <div class="form">
        <form action="RechercheIDPIZZA.php" method="post">
            <h1>MODIFICATION SUR L'ACHAT</h1>
            <p>Modifier c'est qui est incorrect</p><br><br>
            <label for="idpiz">Entrez le numero du pizza</label>
            <input type="number" name="numpiz" id="numpiz">
            <button type="submit" name="rechpizza" value="rechercher">RECHERCHER</button>
        </form>
        <form action="MODIFPIZZA.php" method="post">

            <input type="number" name="numpiz" id="num"><br><br>

          <label for="nompiz">Nom du pizza</label>
          <input type="text" name="nom" id="nom"><br><br>

          <label for="cat"> Categorie du pizza</label>
          <input type="text" name="cat" id="cat"><br><br>

          <label for="prix">Prix du pizza</label>
          <input type="number" name="prix" id="prix"><br><br>

          <label for="nb">Nombre Total</label>
          <input type="number" name="nb" id="nb"><br><br>
          <button type="submit" name="action" value="modifier">MODIFIER</button>
          <button type="submit" name="action" value="supprimer">SUPPRIMER</button>
        </form>
        <script>
            window.onload = function(){
                const urlparams = new URLSearchParams(window.location.search);
    
                const N= urlparams.get('num');
                const No= urlparams.get('nom');
                const C = urlparams.get('cat');
                const P = urlparams.get('prix');
                const Nb = urlparams.get('nb');
               
                if(N) document.getElementById('num').value = N;
                if(No) document.getElementById('nom').value = No;
                if(C) document.getElementById('cat').value = C;
                if(P) document.getElementById('prix').value = P;
                if(Nb) document.getElementById('nb').value = Nb;
                
            }
        </script>

    </div>
</body>
</html>