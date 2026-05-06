<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FORMMODIFCOM</title>
    <link rel="stylesheet" href="global.css">
</head>
<body>
    <div class="form">
    <form action="RechercheIDCOM.php" method="post">
        <h1>MODIFICATION DES COMMANDES</h1>
        <P>Vous pouvez modifier les commandes incorrect ici</P>
        <label >Votre numero de commande </label>
        <input type="number" name="rechidc">
        <button type="submit"  value="rechercher">RECHERCHER</button>
    </form>
    <form action="" method="post">
        <input type="number" name="idc" id="idc">

        <label >Date de commande</label>
        <input type="date" name="date" id="date"><br><br>

        <label>Numero de client</label>
        <input type="number" name="idcli" id="idcl"><br><br>

        <label>Total Commandé</label>
        <input type="number" name="ttl" id="ttl"><br><br>
        <button type="submit" name="action" value="modifier" >MODIFIER</button>
        <button type="submit"name="action" value="supprimer">SUPPRIMER</button>
        </form>
    </div>
    <script>
        window.onload = function(){
            const urlparams = new URLSearchParams(window.location.search);

            const idc= urlparams.get('num');
            const date = urlparams.get('dt');
            const idcl = urlparams.get('cl');
            const ttl = urlparams.get('tot');
           
            if(idc) document.getElementById('idc').value = idc;
            if(date) document.getElementById('date').value = date;
           if(idcl) document.getElementById('idcl').value = idcl;
            if(ttl) document.getElementById('ttl').value = ttl;
            
        }
    </script>
</body>
</html>