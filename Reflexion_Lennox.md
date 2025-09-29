# Reflexion zur CI/CD-Pipeline

Ich habe die Pipeline in einer sauberen Struktur und mit getrennten Jobs aufgebaut.
Zuerst Linting danach die Tests und zum schluss das Simulierte Deployment.

Die Trennung in Linting Test und Deploy macht das ganze übersichtlicher und hilft, Fehler frühzeitig zu erkennen. 
Durch die Verwendung von `--max-warnings=0` beim Linting und den CI-Modus bei Jest, 
werden Fehler gut angezeigt und es stoppt den Prozess sofort.

**Verbesserungsmöglichkeiten**
 Als verbesserung würde ich vorschlagen Artefakte (z.B Test Reports) oder einem echten Deployment-Prozess einzubauen.
Oder man könnte auch die Performance durch Cache (z. B. npm-Cache) noch verbessern.  
