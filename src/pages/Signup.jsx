import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

const Signup = () => {
  const { signup, login } = useAuth(); // use signup from AuthContext
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = data => {
    if (data.password !== data.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }

    // Attempt to signup
    const res = signup(data.email, data.password);

    if (res.success) {
      // automatically log in after signup
      login(data.email, data.password);
      toast.success('Signup successful!');
      navigate('/dashboard');
    } else {
      toast.error(res.message);
    }
  };

  return (
    <>
      <NavBar />
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded shadow max-w-md w-full">
          <h2 className="text-2xl font-bold mb-6 text-center">Signup</h2>

          <div className="mb-4 text-center">
          <Link to="/" className="text-blue-600 hover:underline">
            &larr; Back to Home
          </Link>
        </div>

          <input
            {...register('email', { required: 'Email is required' })}
            placeholder="Email"
            className="w-full mb-3 p-2 border rounded"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

          <input
            {...register('password', { 
              required: 'Password is required', 
              minLength: { value: 6, message: 'Password must be at least 6 chars' } 
            })}
            type="password"
            placeholder="Password"
            className="w-full mb-3 p-2 border rounded"
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}

          <input
            {...register('confirmPassword', { 
              required: 'Confirm your password', 
              validate: value => value === password || 'Passwords do not match' 
            })}
            type="password"
            placeholder="Confirm Password"
            className="w-full mb-3 p-2 border rounded"
          />
          {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Signup
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default Signup;
