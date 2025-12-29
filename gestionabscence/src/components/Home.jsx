import React, { useState } from 'react'
import data from "/home/abdelilah/Desktop/New Folder/Gestion-d-abscence/gestionabscence/src/data/etudiants.json";
import { Link, Navigate } from 'react-router-dom';

const Home = () => {
  const [etudient, setEtudient] = useState(data);

  const changeStatus = (id, nvstatus) => {
    setEtudient(prevState =>
      prevState.map(el =>
        el.id === id ? { ...el, status: nvstatus } : el
      )
    );
  };
    

  return (
    <div className='container m-5 p-5'>
      <div>
        <h1>Welcome</h1>
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>id</th>
            <th>nom</th>
            <th>prenom</th>
            <th>action</th>
            <th>status</th>
          </tr>
        </thead>
        <tbody>
          {etudient.map(el => (
            <tr key={el.id}>
              <td>{el.id}</td>
              <td>{el.nom}</td>
              <td>{el.prenom}</td>
              <td>
                <span
                  onClick={() => changeStatus(el.id, "P")}
                  className="btn btn-success rounded-3 mx-1"
                >
                  P
                </span>
                <span
                  onClick={() => changeStatus(el.id, "R")}
                  className="btn btn-primary rounded-3 mx-1"
                >
                  R
                </span>
                <span
                  onClick={() => changeStatus(el.id, "A")}
                  className="btn btn-danger rounded-3 mx-1"
                >
                  A
                </span>
              </td>
              <td>
                {el.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

         <Link
                  to="/present"
                  className="btn btn-success rounded-3 mx-3"
                >
                  P
                </Link>
                <Link
                  to="/retard"
                  className="btn btn-primary rounded-3 mx-3"
                >
                  R
                </Link>
                <Link   
                  to="/absent"
                
                  className="btn btn-danger rounded-3 mx-3"
                >
                  A
                </Link>
      
    </div>
  );
};

export default Home;
