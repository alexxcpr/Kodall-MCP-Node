[x] tools pentru CRUD
[] de facut extensie chrome (host) pentru a accesa MCP-ul direct din browser
[] de preluat adresa din url.hostname sau ceva de genu (de vazut cum se preia)
[] de verificat daca url-ul este o instanta kodall. Daca nu este, sa dea eroare
[] de verificat daca are sesiune activa pe instanta respectiva, am acces la Cookies/instanta/one.erp.rest.csrf.token si one.erp.rest.auth.token
    doar userii logati sa poata face apeluri din extensie.
[] Daca fac host in extensie chrome, trebuie si o posibilitate de a face management de api key? Ce model se va folosi din extensie? Cum protejam aceasta cheie?
[] Confirmare pentru actiuni critice (update/delete). Sa ceara aprobarea userului pentru acest gen de actiuni.
[] fisier cu skill pentru DM unde are instructiuni despre fiecare entitate, cum functioneaza fluxul de date, entity actions...etc
[] subagenti? e2e flux testing: userul zice agentului principal ce flux vrea sa testeze (inregistrare document in registratura, initiere flux catre 3 departamente, incarcare fisiere pe sarcini, finalizarea sarcinilor respective si verificare de pe contul de registratura daca documentul a ajuns in stare 'finalizat'. ). Apoi avem 4 subagenti (1 ptr dep registratura, cate 1 pentru fiecare din cele 3 departamente, fiecare cu userul lui si drepturile lui). Asa se testeaza atat fluxul cat si drepturile, 2 in 1. 