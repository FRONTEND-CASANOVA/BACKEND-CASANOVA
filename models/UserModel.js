import pool from '../config/db.js';
import bcrypt from 'bcryptjs';
import validator from "validator";





export const createUser = async (email, password) =>{
    if(email === '') {
        throw new Error('Invalid email');
    }

    if (!validator.isEmail(email)) {
        throw new Error('Invalid email format');
    }
    const [user] =await pool.query(
        'SELECT * FROM tbluser WHERE email = ?'
        [email]
    )

    if (user) {
        throw new Error('Account is already created with that email');
    }

    if(password == ''){
        throw new Error('Invalid Password');
    }

    if (!validator.isStrongPassword(password)){
        throw new Error ('Password is to weak');
    }

    const salt = bcrypt.genSaltSync(10);
    const newPassword = bcrypt.hashSync(password, salt);

    const [newUser] = await pool.query(
        "INSERT INTO tbluser (email, password) VALUES (?, ?)",
        [email, newPassword]
    )
    return newUser.insertId;

}


