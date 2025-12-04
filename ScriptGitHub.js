var nomecompleto = "";
var identificador = "";
var debitocredito = "";
var senha = "";
var livrodegeografia = "";
var mochiladeindisses = 000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000;
var bapontuation = 0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000;
onEvent("BOTAODEREGISTRAR", "click", function( ) {
  setScreen("sigmaelindo");
});
onEvent("finalisarregistro", "click", function( ) {
  nomecompleto = getText("nomecompleto");
  identificador = getText("identificador");
  debitocredito = getText("debitocredito");
  createRecord("tabelaperioticaemuitoruim", {name:nomecompleto,idengurdar:identificador,debitocredital:debitocredito}, function(record) {
    if (record) {
      setText("NOMEHEROI", identificador);
      setText("text_input3", nomecompleto);
      setScreen("INICIOSIGMA");
    }
  });
});
onEvent("button2", "click", function( ) {
  identificador = getText("NOMEHEROI");
  senha = getText("text_input3");
  readRecords("tabelaperioticaemuitoruim", {}, function(records) {
    for (var livrodashoppe =0; livrodashoppe < records.length; livrodashoppe++) {
      if (identificador == records[livrodashoppe].idengurdar && senha ==(records[livrodashoppe]).senhasal) {
        setScreen("loginfeitocomsusseso");
      }
    }
  });
});
onEvent("voltarsapo", "click", function( ) {
  setScreen("INICIOSIGMA");
});
onEvent("voltarsigmalindo", "click", function( ) {
  setScreen("INICIOSIGMA");
});
onEvent("aceitarquestionario", "click", function( ) {
  perguntasdbosta();
  setScreen("questionariocria135");
});
function perguntasdbosta() {
  readRecords("SUS", {}, function(records) {
    if (mochiladeindisses < 2) {
      setText("pergunta", (records[mochiladeindisses]).pergunta);
      setText("resposta1", (records[mochiladeindisses]).opcaoa);
      setText("respost2", (records[mochiladeindisses]).opcaob);
      livrodegeografia = (records[mochiladeindisses]).resposta;
      setProperty("radio_button1", "checked", false);
      setProperty("radio_button2", "checked", false);
    }
  });
}
onEvent("radio_button2", "click", function() {
  senha = getText("resposta1");
  bilr();
  mochiladeindisses = mochiladeindisses + 1;
  if (mochiladeindisses > 2) {
    setProperty("enviarpergunta1", "hidden", false);
  }
});
onEvent("radio_button2", "click", function( ) {
  senha = getText("resposta1");
  bilr();
  mochiladeindisses = mochiladeindisses + 1;
  if (mochiladeindisses > 2) {
    setProperty("enviarpergunta1", "hidden", false);
  }
});
function bilr() {
  if (livrodegeografia == senha) {
    bapontuation = bapontuation + 1;
    setText("pointinhos",bapontuation );
  }
  perguntasdbosta();
}
onEvent("enviarpergunta1", "click", function( ) {
  setScreen("youwinoquestionario");
  playSound("Results-Screen---Mario-Party-9.mp3", false);
});
