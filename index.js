import db from './config/db.js';
import UserDAO from './dao/userDAO.js';
import userDAO from './dao/userDAO.js';

(async function () {
    let dbs = new db();
    let userDAO = new UserDAO();

    await dbs.conectar();

    let result = await userDAO.crear({ username: 'imnotrichi', email: 'ricardo@gmail.com' });
    console.log(result);

    await userDAO.crear({ username: 'abelsan_13', email: 'abel@gmail.com' });
    await userDAO.crear({ username: 'licoreeee', email: 'victoria@gmail.com' });
    await userDAO.crear({ username: 'pipucate', email: 'diego@gmail.com' });

    let eliminarResult = await userDAO.eliminar(result);
    console.log(eliminarResult);

    dbs.desconectar();
})();