import { useState } from 'react';
import { Navigate} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css'; 



const TEACHERS_DATA = [
  { email: 'imane@gmail.com', password: '12345' },
  { email: 'abdelilah@gmail.com', password: '12345' }
];

function Authentification() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setError('');

    const teacher = TEACHERS_DATA.find(
      t => t.email === email && t.password === password
    );
    console.log(teacher);

    if (teacher) {
      setIsLoggedIn(true);
    } else {
      setError('Email ou mot de passe incorrect');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };



  if (isLoggedIn) {
    console.log("redirection...");
    return <Navigate to="/home"  />;
  }


  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <h2 className="h3 fw-bold text-dark">Espace Professeur</h2>
                  <p className="text-muted">Connectez-vous à votre compte</p>
                </div>

                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}

                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold text-start w-100">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Saisir votre email"
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className="form-label fw-semibold text-start w-100">
                    Mot de passe
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="********"
                  />
                </div>

                <button
                  onClick={handleLogin}
                  className="btn btn-primary btn-lg w-100"
                >
                  Se connecter
                </button>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Authentification;