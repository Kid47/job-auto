import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'motion/react';
import { UserPlus, ArrowRight } from 'lucide-react';
import { loginStart, loginSuccess, loginFailure } from '../../redux/slices/authSlice';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import toast from 'react-hot-toast';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state: any) => state.auth);
  
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data: any) => {
    dispatch(loginStart());
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const mockResponse = {
        user: { id: '1', name: data.name, email: data.email, role: 'candidate' as const },
        token: 'mock-jwt-token'
      };
      
      dispatch(loginSuccess(mockResponse));
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (err) {
      dispatch(loginFailure('Registration failed'));
      toast.error('Registration failed.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 h-[400px] w-[400px] bg-primary-200/20 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <div className="text-center mb-8">
            <Link to="/" className="text-3xl font-extrabold text-primary-600 mb-2 inline-block">HireAI</Link>
            <h2 className="text-xl font-bold text-slate-900">Create account</h2>
            <p className="text-slate-500">Join thousands of candidates automating their career</p>
        </div>

        <Card className="shadow-2xl">
          <CardHeader>
            <CardTitle className="text-center flex items-center justify-center">
              <UserPlus className="w-5 h-5 mr-2 text-primary-600" />
              Sign Up
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                 label="Full Name"
                 type="text"
                 placeholder="John Doe"
                 error={errors.name?.message as string}
                 {...register('name', { required: 'Name is required' })}
              />
              <Input
                 label="Email"
                 type="email"
                 placeholder="john@example.com"
                 error={errors.email?.message as string}
                 {...register('email', { 
                   required: 'Email is required',
                   pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                 })}
              />
              <Input
                 label="Password"
                 type="password"
                 placeholder="••••••••"
                 error={errors.password?.message as string}
                 {...register('password', { 
                   required: 'Password is required',
                   minLength: { value: 6, message: 'Minimum 6 characters' }
                 })}
              />

              <Button type="submit" className="w-full" isLoading={loading}>
                Create Account
              </Button>
            </form>
            
            <div className="mt-8 pt-6 border-t border-slate-100">
               <p className="text-center text-sm text-slate-600">
                 Already have an account? {' '}
                 <Link to="/login" className="font-bold text-primary-600 hover:underline">
                   Sign In
                 </Link>
               </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
