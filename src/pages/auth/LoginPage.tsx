import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'motion/react';
import { Mail, Lock, LogIn, ArrowRight } from 'lucide-react';
import { loginStart, loginSuccess, loginFailure } from '../../redux/slices/authSlice';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import toast from 'react-hot-toast';

export const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state: any) => state.auth);
  
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data: any) => {
    dispatch(loginStart());
    try {
      // Mock API Call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockResponse = {
        user: { id: '1', name: 'John Doe', email: data.email, role: 'candidate' as const },
        token: 'mock-jwt-token'
      };
      
      dispatch(loginSuccess(mockResponse));
      toast.success('Successfully logged in!');
      navigate('/dashboard');
    } catch (err) {
      dispatch(loginFailure('Invalid credentials'));
      toast.error('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#f8fafc] relative overflow-hidden">
      {/* Refined background effects */}
      <div className="absolute top-0 right-0 h-[600px] w-[600px] bg-primary-200/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 h-[600px] w-[600px] bg-blue-200/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10"
      >
        <div className="text-center mb-10">
            <Link to="/" className="text-4xl font-black text-primary-600 mb-2 tracking-tight inline-block">HireAI</Link>
            <h2 className="text-2xl font-bold text-slate-900 mt-2">Welcome Back</h2>
            <p className="text-slate-500 mt-1">Sign in to your career copilot</p>
        </div>

        <Card className="shadow-xl bg-white/80 backdrop-blur-xl border-white/40">
          <CardHeader>
            <CardTitle className="text-center font-bold text-slate-800">
              Account Login
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1">
                <Input
                   label="Email"
                   type="email"
                   placeholder="name@company.com"
                   error={errors.email?.message as string}
                   {...register('email', { 
                     required: 'Email is required',
                     pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                   })}
                />
              </div>
              <div className="space-y-1">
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
              </div>

              <div className="flex items-center justify-between py-2">
                <label className="flex items-center text-sm text-slate-600 cursor-pointer">
                  <input type="checkbox" className="mr-2 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                  Remember me
                </label>
                <Link to="/forgot-password" title="Forgot Password" className="text-sm font-medium text-primary-600 hover:underline">
                  Forgot Password?
                </Link>
              </div>

              <Button type="submit" className="w-full" isLoading={loading}>
                Sign In
              </Button>
            </form>
            
            <div className="mt-8 pt-6 border-t border-slate-100">
               <p className="text-center text-sm text-slate-600">
                 Don't have an account? {' '}
                 <Link to="/register" className="font-bold text-primary-600 hover:underline">
                   Create an Account
                 </Link>
               </p>
            </div>
          </CardContent>
        </Card>
        
        <div className="mt-8 text-center">
            <Link to="/" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-primary-600 transition-colors">
              <ArrowRight className="w-4 h-4 mr-2 rotate-180" /> Back to home
            </Link>
        </div>
      </motion.div>
    </div>
  );
};
