// import express, { Request, Response } from "express"
// import { Pool } from "pg";
// import dotenv from "dotenv";
// import path from "path";
// const app = express()
// const port = 5000

// dotenv.config({path: path.join(process.cwd(), ".env") })

// //parser
// app.use(express.json());

// //DB
// const pool = new Pool({
//     connectionString: `${process.env.CONNECTION_STR}`
// })

// const initDB = async () => {
//     await pool.query(
//       `CREATE TABLE IF NOT EXISTS users(
//       id SERIAL PRIMARY KEY,
//       name VARCHAR(100) NOT NULL,
//       email VARCHAR(150) UNIQUE NOT NULL,
//       age INT,
//       phone VARCHAR(15),
//       address TEXT,
//       created_at TIMESTAMP DEFAULT NOW(),
//       updated_at TIMESTAMP DEFAULT NOW()
//       )`);

//       await pool.query(
//       `CREATE TABLE IF NOT EXISTS todos(
//       id SERIAL PRIMARY KEY,
//       user_id INT REFERENCES users(id) ON DELETE CASCADE,
//       title VARCHAR(200) NOT NULL,
//       description TEXT,
//       completed BOOLEAN DEFAULT false,
//       due_date DATE,
//       created_at TIMESTAMP DEFAULT NOW(),
//       updated_at TIMESTAMP DEFAULT NOW()
//       )`);
// }

// initDB().catch((error) => {
//   console.error('Database initialization failed:', error)
//   process.exit(1)
// })


// app.get('/', ( req : Request, res : Response ) => {
//   res.send('Hello World! Shakil Mia') //postman terminal e dhekabe
// })

// //users crud
// app.post("/users", async (req: Request, res: Response) => {
//   const { name, email, age, phone, address } = req.body;

//   try {
//     const result = await pool.query(
//       `INSERT INTO users(name, email, age, phone, address) VALUES($1, $2, $3, $4, $5) RETURNING *`,
//       [name, email, age, phone, address]
//     );
//     // console.log(result.rows[0]);
//     res.status(201).json({
//       success: true,
//       message: "Data Instered Successfully",
//       data: result.rows[0],
//     });
//   } catch (err: any) {
//     res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// });

// // users Crud
// app.get("/users", async (req: Request, res: Response) => {
//   try {
//     const result = await pool.query(`SELECT * FROM users`);

//     res.status(200).json({
//       success: true,
//       message: "Users retrieved successfully",
//       data: result.rows,
//     });
//   } catch (err: any) {
//     res.status(500).json({
//       success: false,
//       message: err.message,
//       datails: err,
//     });
//   }
// });

// app.get("/users/:id", async (req: Request, res: Response) => {
//   // console.log(req.params.id);
//   try {
//     const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [
//       req.params.id,
//     ]);

//     if (result.rows.length === 0) {
//       res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     } else {
//       res.status(200).json({
//         success: true,
//         message: "User fetched successfully",
//         data: result.rows[0],
//       });
//     }
//   } catch (err: any) {
//     res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// });

// app.put("/users/:id", async (req: Request, res: Response) => {
//   // console.log(req.params.id);
//   const { name, email, age, phone, address } = req.body;
//   try {
//     const result = await pool.query(
//       `UPDATE users SET name=$1, email=$2,age=$3,phone=$4,address=$5 WHERE id=$6 RETURNING *`,
//       [name, email, age, phone, address, req.params.id]
//     );

//     if (result.rows.length === 0) {
//       res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     } else {
//       res.status(200).json({
//         success: true,
//         message: "User updated successfully",
//         data: result.rows[0],
//       });
//     }
//   } catch (err: any) {
//     res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// });

// app.delete("/users/:id", async (req: Request, res: Response) => {
//   // console.log(req.params.id);
//   try {
//     const result = await pool.query(`DELETE FROM users WHERE id = $1`, [
//       req.params.id,
//     ]);

//     if (result.rowCount === 0) {
//       res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     } else {
//       res.status(200).json({
//         success: true,
//         message: "User deleted successfully",
//         data: null,
//       });
//     }
//   } catch (err: any) {
//     res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// });

// //todos crud
// app.post("/todos", async (req: Request, res: Response) => {
//   const { user_id, title } = req.body;

//   try {
//     const result = await pool.query(
//       `INSERT INTO todos(user_id, title) VALUES($1, $2) RETURNING *`,
//       [user_id, title]
//     );
//     res.status(201).json({
//       success: true,
//       message: "Todo created",
//       data: result.rows[0],
//     });
//   } catch (err: any) {
//     res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// });

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })


import express, { NextFunction, Request, Response } from "express";
import { Pool } from "pg";
import dotenv from "dotenv";
import path from "path";

const app = express();
const port = 5000;

dotenv.config({ path: path.join(process.cwd(), ".env") });

app.use(express.json());

// ================= DB =================
const pool = new Pool({
  connectionString: process.env.CONNECTION_STR,
});

// ================= INIT DB =================
const initDB = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      age INT,
      phone VARCHAR(15),
      address TEXT,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS todos(
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(200) NOT NULL,
      description TEXT,
      completed BOOLEAN DEFAULT false,
      due_date DATE,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    )
  `);
};

initDB().catch((err) => {
  console.error("DB init failed:", err);
  process.exit(1);
});

// logger middleware
const logger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}\n`);
  next();
};

app.get("/", logger, (req: Request, res: Response) => {
  res.send("Hello Next Level Developers!");
});

// ================= ROOT =================
app.get("/", (req: Request, res: Response) => {
  res.send("Server is running 🚀");
});


// ================= USERS CRUD =================

// Create User
app.post("/users", async (req: Request, res: Response) => {
  const { name, email, age, phone, address } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO users(name, email, age, phone, address)
       VALUES($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, email, age, phone, address]
    );

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// Get All Users
app.get("/users", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`SELECT * FROM users`);

    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// Get User By ID
app.get("/users/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT * FROM users WHERE id=$1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// Update User
app.put("/users/:id", async (req: Request, res: Response) => {
  const { name, email, age, phone, address } = req.body;

  try {
    const result = await pool.query(
      `UPDATE users 
       SET name=$1, email=$2, age=$3, phone=$4, address=$5
       WHERE id=$6
       RETURNING *`,
      [name, email, age, phone, address, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// Delete User
app.delete("/users/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `DELETE FROM users WHERE id=$1`,
      [req.params.id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: null,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});


// ================= TODOS CRUD =================

// Create Todo
app.post("/todos", async (req: Request, res: Response) => {
  const { user_id, title, description, due_date } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO todos(user_id, title, description, due_date)
       VALUES($1, $2, $3, $4)
       RETURNING *`,
      [user_id, title, description, due_date]
    );

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// Get All Todos
app.get("/todos", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`SELECT * FROM todos`);

    res.status(200).json({
      success: true,
      message: "Todos retrieved successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// Get Todo By ID
app.get("/todos/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT * FROM todos WHERE id=$1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Todo fetched successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// Update Todo
app.put("/todos/:id", async (req: Request, res: Response) => {
  const { title, description, completed, due_date } = req.body;

  try {
    const result = await pool.query(
      `UPDATE todos 
       SET title=$1, description=$2, completed=$3, due_date=$4
       WHERE id=$5
       RETURNING *`,
      [title, description, completed, due_date, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// Delete Todo
app.delete("/todos/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `DELETE FROM todos WHERE id=$1`,
      [req.params.id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
      data: null,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});


// ================= 404 =================
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  });
});


// ================= SERVER =================
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});