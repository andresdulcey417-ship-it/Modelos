Actividad 2 

¿Qué componente se encarga de recibir la petición HTTP y dirigirla al controlador?
RT: el encargado es el enrutador (ROUTER) o en patrones mas especificos como en java/spring 
el front controller funciona como el conserje intercepta la solicitud del HTTP que llega al
cliente y analiza el URL y el metodo decide que controlador especifico debe enviarla

¿Qué componente se encarga de comunicarse con la base de datos?
RT: El componente encargado es el Modelo (Model), operado específicamente a través de 
herramientas como un ORM Contiene la lógica de acceso a datos. Se encarga de hacer las consultas (Queries), insertar, actualizar o eliminar registros en la base de datos y transformar esos datos en objetos que el código pueda entender

¿Qué componente envía finalmente la respuesta HTTP al cliente?
El Controlador (Controller) es quien da la orden final, pero la respuesta la construye y transmite el Servidor Web / Servidor de Aplicaciones Una vez que el controlador recibe los datos procesados, empaqueta la información (ya sea en formato JSON, HTML o XML) junto con un código de estado HTTP (como el famoso 200 OK o 404 Not Found) y el servidor se encarga de transmitir esos bytes de vuelta por la red hacia el navegador o app del cliente

Actividad 3
Relaciona el tipo de petición con su código de respuesta HTTP:

Petición  Código esperado	    Significado / Contexto
GET	      200 OK	            La solicitud ha tenido éxito y el servidor devuelve los datos solicitados.
POST	  201 Created	        La solicitud ha tenido éxito y se ha creado un nuevo recurso (también puede ser 200 OK en ciertos flujos).
DELETE	  200 OK o 204          La eliminación fue exitosa. 204 indica que se completó con éxito pero no hay contenido que devolver