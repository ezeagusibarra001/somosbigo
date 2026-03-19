export const dueñoPaymentAproval = (
  to_name: string,
  total_amount: string,
  order_id: string
) => {
  return `<!DOCTYPE html>
  <html lang="en">
  
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SomosBigo - Pago Aprobado</title>
    <link href="https://fonts.googleapis.com/css2?family=Mada:wght@400;700&display=swap" rel="stylesheet" />
    <style>
      body {
        font-family: "Mada", sans-serif;
        margin: 0;
        padding: 0;
        background-color: #f3eee2;
      }
  
      .container {
        max-width: 600px;
        margin: 20px auto;
        padding: 20px;
        background-color: #ffffff;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        border-radius: 8px;
      }
  
      header {
        text-align: center;
        margin-bottom: 20px;
      }
  
      header img {
        max-width: 100%;
        height: auto;
      }
  
      p {
        margin: 0 0 15px;
        line-height: 1.6;
        color: #333;
      }
  
      .message-box {
        padding: 12px;
        border-left: 4px solid #b278b6;
        font-style: italic;
        margin-bottom: 20px;
      }
  
      .payment-details {
        background-color: #b278b6;
        color: #fff;
        padding: 15px;
        border-radius: 8px;
        margin-bottom: 20px;
      }
  
      .social-icons {
        list-style: none;
        padding: 0;
        margin: 0;
        text-align: center;
      }
  
      .social-icons li {
        display: inline-block;
        margin-right: 10px;
      }
  
      .social-icons img {
        width: 30px;
        height: 30px;
      }
  
      footer {
        text-align: center;
        color: #333;
        margin-top: 20px;
      }
    </style>
  </head>
  
  <body>
    <div class="container">
      <header>
        <img style="height: 100px"
          src="https://firebasestorage.googleapis.com/v0/b/bigo-web-app.appspot.com/o/assets%2Flogo_desc_violeta.png?alt=media&token=cb30355f-4a01-4cb7-a4d3-b148178d609d"
          alt="SomosBigo Logo" />
      </header>
  
      <p>Hola ${to_name},</p>
      <p>Nos alegra informarte que tu pago ha sido aprobado exitosamente!</p>
      <div class="payment-details">
        <p style="color: white"><strong>Detalles del pago:</strong></p>
        <p style="color: white">Total: ${total_amount}</p>
        <p style="color: white">Orden ID: ${order_id}</p>
      </div>
  
      <p>
        Tu satisfacción es nuestra prioridad. Si tienes alguna consulta o
        pregunta, no dudes en contactarnos.
      </p>
      <p>
        Gracias por elegir nuestros servicios. Nos encantaria apoyarte en lo que
        necesites en el futuro.
      </p>
  
      <p style="color: #b278b6">
        Te deseamos lo mejor,<br />Equipo de SomosBigo
      </p>
  
      <ul class="social-icons">
        <li>
          <a href="https://facebook.com/somosbigo" target="_blank">
            <img style="width: 50px; height: 50px"
              src="https://firebasestorage.googleapis.com/v0/b/bigo-web-app.appspot.com/o/assets%2Ffacebook.png?alt=media&token=30db2465-b231-43a8-8ac9-b194180cf806"
              alt="Facebook" />
          </a>
        </li>
        <li>
          <a href="https://www.instagram.com/somosbigo" target="_blank">
            <img style="width: 50px; height: 50px"
              src="https://firebasestorage.googleapis.com/v0/b/bigo-web-app.appspot.com/o/assets%2Finstagram.png?alt=media&token=ab9ef770-b186-457e-8a06-22775b40d8b1"
              alt="Instagram" />
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/company/somosbigo" target="_blank">
            <img style="width: 50px; height: 50px"
              src="https://firebasestorage.googleapis.com/v0/b/bigo-web-app.appspot.com/o/assets%2Flinkedin.png?alt=media&token=0b22ffe2-54bd-4c52-bf23-7ea5a608d7eb"
              alt="Linkedin">
          </a>
        </li>
      </ul>
      <footer>&copy; 2024 SomosBigo. Todos los derechos reservados.</footer>
    </div>
  </body>
  
  </html>`;
};

export const cuidadorPaymentAproval = (
  to_name: string,
  total_amount: string,
  order_id: string
) => {
  return `<!DOCTYPE html>
  <html lang="en">
  
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SomosBigo - Pago Aprobado</title>
    <link href="https://fonts.googleapis.com/css2?family=Mada:wght@400;700&display=swap" rel="stylesheet" />
    <style>
      body {
        font-family: "Mada", sans-serif;
        margin: 0;
        padding: 0;
        background-color: #f3eee2;
        /* Cream */
      }
  
      .container {
        max-width: 600px;
        margin: 20px auto;
        padding: 20px;
        background-color: #ffffff;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        border-radius: 8px;
      }
  
      header {
        text-align: center;
        margin-bottom: 20px;
      }
  
      header img {
        max-width: 100%;
        height: auto;
      }
  
      p {
        margin: 0 0 15px;
        line-height: 1.6;
        color: #333;
        /* Dark text */
      }
  
      .message-box {
        padding: 12px;
        border-left: 4px solid #b278b6;
        /* Main violet color */
        font-style: italic;
        margin-bottom: 20px;
      }
  
      .payment-details {
        background-color: #b278b6;
        /* Main violet color */
        color: #fff;
        /* White text */
        padding: 15px;
        border-radius: 8px;
        margin-bottom: 20px;
      }
  
      .social-icons {
        list-style: none;
        padding: 0;
        margin: 0;
        text-align: center;
      }
  
      .social-icons li {
        display: inline-block;
        margin-right: 10px;
      }
  
      .social-icons img {
        width: 30px;
        height: 30px;
      }
  
      footer {
        text-align: center;
        color: #333;
        /* Dark text */
        margin-top: 20px;
      }
    </style>
  </head>
  
  <body>
    <div class="container">
      <header>
        <img style="height: 100px"
          src="https://firebasestorage.googleapis.com/v0/b/bigo-web-app.appspot.com/o/assets%2Flogo_desc_violeta.png?alt=media&token=cb30355f-4a01-4cb7-a4d3-b148178d609d"
          alt="SomosBigo Logo" />
      </header>
  
      <p>Hola ${to_name},</p>
      <p>
        ¡Felicitaciones! Has sido contratado para un nuevo servicio en
        SomosBigo.
      </p>
      <div class="payment-details">
        <p style="color: white"><strong>Detalles del pago:</strong></p>
        <p style="color: white">Total: ${total_amount}</p>
        <p style="color: white">Orden ID: ${order_id}</p>
      </div>
  
      <p>
        Tu dedicación y cuidado son fundamentales para brindar la mejor
        experiencia a nuestras mascotas y sus dueños. Si tienes alguna pregunta
        o necesitas más información sobre el servicio, no dudes en contactarnos.
      </p>
      <p>
        Agradecemos tu compromiso con SomosBigo. Estamos aquí para apoyarte en
        lo que necesites en el futuro.
      </p>
  
      <p style="color: #b278b6">
        ¡Gracias por formar parte de nuestro equipo!<br />Equipo de SomosBigo
      </p>
  
      <ul class="social-icons">
        <li>
          <a href="https://facebook.com/somosbigo" target="_blank">
            <img style="width: 50px; height: 50px"
              src="https://firebasestorage.googleapis.com/v0/b/bigo-web-app.appspot.com/o/assets%2Ffacebook.png?alt=media&token=30db2465-b231-43a8-8ac9-b194180cf806"
              alt="Facebook" />
          </a>
        </li>
        <li>
          <a href="https://www.instagram.com/somosbigo" target="_blank">
            <img style="width: 50px; height: 50px"
              src="https://firebasestorage.googleapis.com/v0/b/bigo-web-app.appspot.com/o/assets%2Finstagram.png?alt=media&token=ab9ef770-b186-457e-8a06-22775b40d8b1"
              alt="Instagram" />
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/company/somosbigo" target="_blank">
            <img style="width: 50px; height: 50px"
              src="https://firebasestorage.googleapis.com/v0/b/bigo-web-app.appspot.com/o/assets%2Flinkedin.png?alt=media&token=0b22ffe2-54bd-4c52-bf23-7ea5a608d7eb"
              alt="Linkedin">
          </a>
        </li>
      </ul>
  
      <footer>&copy; 2024 SomosBigo. Todos los derechos reservados.</footer>
    </div>
  </body>
  
  </html>
    `;
};

export const rateCuidador = (to_name: string, url: string) => {
  return `<!DOCTYPE html>
  <html lang="en">
  
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SomosBigo - Template</title>
    <link href="https://fonts.googleapis.com/css2?family=Mada:wght@400;700&display=swap" rel="stylesheet" />
    <style>
      body {
        font-family: "Mada", sans-serif;
        margin: 0;
        padding: 0;
        background-color: #f3eee2;
      }
  
      .container {
        max-width: 600px;
        margin: 20px auto;
        padding: 20px;
        background-color: #ffffff;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        border-radius: 8px;
      }
  
      header {
        text-align: center;
        margin-bottom: 20px;
      }
  
      header img {
        max-width: 100%;
        height: auto;
      }
  
      p {
        margin: 0 0 15px;
        line-height: 1.6;
        color: #333;
      }
  
      .message-box {
        padding: 12px;
        border-left: 4px solid #b278b6;
        font-style: italic;
        margin-bottom: 20px;
      }
  
      .payment-details {
        background-color: #b278b6;
        color: #fff;
        padding: 15px;
        border-radius: 8px;
        margin-bottom: 20px;
      }
  
      .social-icons {
        list-style: none;
        padding: 0;
        margin: 0;
        text-align: center;
      }
  
      .social-icons li {
        display: inline-block;
        margin-right: 10px;
      }
  
      .social-icons img {
        width: 30px;
        height: 30px;
      }
  
      footer {
        text-align: center;
        color: #333;
        margin-top: 20px;
      }
    </style>
  </head>
  
  <body>
    <div class="container">
      <header>
        <img style="height: 100px"
          src="https://firebasestorage.googleapis.com/v0/b/bigo-web-app.appspot.com/o/assets%2Flogo_desc_violeta.png?alt=media&token=cb30355f-4a01-4cb7-a4d3-b148178d609d"
          alt="SomosBigo Logo" />
      </header>
  
      <p>Hola ${to_name},</p>
      <p>Muchas gracias por contratar nuestros servicios!</p>
  
      <p>Nos darias una mano calificando al cuidador? Esto nos ayuda a mejorar y poder brindarte un servicio cada vez
        mejor.</p>
  
      <p>Hace clic <a href=${url} target="_blank">ACA</a> para calificar a tu cuidador.</p>
  
      <p>Si el link no abre podes ingresar desde aca: ${url}</p>
  
      <p>Muchas gracias!</p>
  
      <p style="color: #b278b6">
        Te deseamos lo mejor,<br />Equipo de SomosBigo
      </p>
  
      <ul class="social-icons">
        <li>
          <a href="https://facebook.com/somosbigo" target="_blank">
            <img style="width: 50px; height: 50px"
              src="https://firebasestorage.googleapis.com/v0/b/bigo-web-app.appspot.com/o/assets%2Ffacebook.png?alt=media&token=30db2465-b231-43a8-8ac9-b194180cf806"
              alt="Facebook" />
          </a>
        </li>
        <li>
          <a href="https://www.instagram.com/somosbigo" target="_blank"></a>
          <img style="width: 50px; height: 50px"
            src="https://firebasestorage.googleapis.com/v0/b/bigo-web-app.appspot.com/o/assets%2Finstagram.png?alt=media&token=ab9ef770-b186-457e-8a06-22775b40d8b1"
            alt="Instagram" />
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/company/somosbigo" target="_blank">
            <img style="width: 50px; height: 50px"
              src="https://firebasestorage.googleapis.com/v0/b/bigo-web-app.appspot.com/o/assets%2Flinkedin.png?alt=media&token=0b22ffe2-54bd-4c52-bf23-7ea5a608d7eb"
              alt="Linkedin">
          </a>
        </li>
      </ul>
      <footer>&copy; 2024 SomosBigo. Todos los derechos reservados.</footer>
    </div>
  </body>
  
  </html>`;
};
