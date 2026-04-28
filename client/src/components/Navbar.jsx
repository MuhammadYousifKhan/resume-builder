import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { X, Leaf } from 'lucide-react';
import { logout, updateUser } from '../app/features/authSlice';
import api from '../configs/api';
import toast from 'react-hot-toast';
import { fieldCatalog, normalizeField } from '../utils/templateCatalog';

const Navbar = () => {
  const { user, token } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [showProfileEditor, setShowProfileEditor] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [profileDraft, setProfileDraft] = useState({
    name: '',
    field: 'tech',
    experienceLevel: 'entry',
    targetRole: '',
  });

  useEffect(() => {
    if (!user) return;

    setProfileDraft({
      name: user.name || '',
      field: normalizeField(user.careerProfile?.field),
      experienceLevel: user.careerProfile?.experienceLevel || 'entry',
      targetRole: user.careerProfile?.targetRole || '',
    });
  }, [user]);

  const logoutUser = () => {
    navigate('/');
    dispatch(logout());
  };

  const isHome = location.pathname === '/';
  const isTemplates = location.pathname === '/templates';
  const isDashboard = location.pathname === '/app';

  const navLinkClass = (active) =>
    `px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
      active
        ? 'bg-indigo-50 text-indigo-700 border border-indigo-100'
        : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
    }`;

  const saveProfile = async (e) => {
    e.preventDefault();

    try {
      setIsSaving(true);
      const { data } = await api.put(
        '/api/users/profile',
        {
          name: profileDraft.name,
          careerProfile: {
            field: profileDraft.field,
            experienceLevel: profileDraft.experienceLevel,
            targetRole: profileDraft.targetRole,
          },
        },
        {
          headers: { Authorization: token },
        }
      );

      dispatch(updateUser(data.user));
      toast.success(data.message);
      setShowProfileEditor(false);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link to="/" className="flex items-center gap-2 transition-transform hover:scale-[1.02]">
          <div className="size-9 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-600/20">
            <Leaf className="text-white size-5" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">CareerMint</span>
        </Link>
        <div className="hidden md:flex items-center gap-2">
          <Link to="/" className={navLinkClass(isHome)}>
            Home
          </Link>
          <Link to="/templates" className={navLinkClass(isTemplates)}>
            Templates
          </Link>
          {user && (
            <Link to="/app" className={navLinkClass(isDashboard)}>
              Dashboard
            </Link>
          )}
        </div>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <button
                type="button"
                onClick={() => setShowProfileEditor(true)}
                className="sm:hidden size-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold border border-indigo-200"
              >
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </button>
              <button
                type="button"
                onClick={() => setShowProfileEditor(true)}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-full hover:border-indigo-200 hover:bg-indigo-50/50 transition-colors"
              >
                <div className="size-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="text-sm font-medium text-slate-700">{user.name}</span>
              </button>
              <button
                onClick={logoutUser}
                className="hidden md:block text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors px-4 py-2 hover:bg-indigo-50 rounded-full"
              >
                Sign out
              </button>
            </>
          ) : (
            <div className="hidden md:flex gap-3">
              <Link
                to="/app?state=login"
                className="px-5 py-2.5 rounded-full text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 transition-all font-medium text-sm"
              >
                Log in
              </Link>
              <Link
                to="/app?state=register"
                className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 hover:bg-slate-800 shadow-md shadow-slate-900/20 transition-all rounded-full text-white font-medium text-sm"
              >
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-slate-800 active:scale-95 transition ml-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-md flex flex-col items-center justify-center text-lg gap-8 md:hidden transition-all duration-300 ${
          menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className={`flex flex-col items-center gap-8 transform transition-transform duration-500 delay-100 ${menuOpen ? 'translate-y-0' : 'translate-y-8'}`}>
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className={`font-medium ${
              isHome ? 'text-indigo-300' : 'text-white hover:text-indigo-300'
            }`}
          >
            Home
          </Link>
          <Link
            to="/templates"
            onClick={() => setMenuOpen(false)}
            className={`font-medium ${
              isTemplates ? 'text-indigo-300' : 'text-white hover:text-indigo-300'
            }`}
          >
            Templates
          </Link>
          {user ? (
            <>
              <Link
                to="/app"
                onClick={() => setMenuOpen(false)}
                className={`font-medium ${
                  isDashboard ? 'text-indigo-300' : 'text-white hover:text-indigo-300'
                }`}
              >
                Dashboard
              </Link>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  logoutUser();
                }}
                className="mt-4 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 transition-colors text-white rounded-full font-medium"
              >
                Sign out
              </button>
            </>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full px-6">
              <Link
                to="/app?state=login"
                onClick={() => setMenuOpen(false)}
                className="px-6 py-2 bg-white/10 text-white rounded-full font-medium text-center"
              >
                Log in
              </Link>
              <Link
                to="/app?state=register"
                onClick={() => setMenuOpen(false)}
                className="px-6 py-2 bg-white text-indigo-600 rounded-full font-medium text-center"
              >
                Get Started
              </Link>
            </div>
          )}
          <button
            onClick={() => setMenuOpen(false)}
            className="mt-8 active:scale-95 size-12 flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors text-white rounded-full"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
      </div>

      {showProfileEditor && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center px-4"
          onClick={() => setShowProfileEditor(false)}
        >
          <form
            onSubmit={saveProfile}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-indigo-600">Profile</p>
                <h2 className="text-2xl font-bold text-slate-900">Edit your profile</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowProfileEditor(false)}
                className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Name</span>
                <input
                  required
                  value={profileDraft.name}
                  onChange={(e) =>
                    setProfileDraft((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white"
                  placeholder="Your name"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Field</span>
                  <select
                    value={profileDraft.field}
                    onChange={(e) =>
                      setProfileDraft((prev) => ({ ...prev, field: e.target.value }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white"
                  >
                    {Object.entries(fieldCatalog).map(([key, value]) => (
                      <option key={key} value={key}>
                        {value.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Experience</span>
                  <select
                    value={profileDraft.experienceLevel}
                    onChange={(e) =>
                      setProfileDraft((prev) => ({
                        ...prev,
                        experienceLevel: e.target.value,
                      }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white"
                  >
                    <option value="student">Student</option>
                    <option value="entry">Entry</option>
                    <option value="mid">Mid</option>
                    <option value="senior">Senior</option>
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Target role</span>
                <input
                  value={profileDraft.targetRole}
                  onChange={(e) =>
                    setProfileDraft((prev) => ({
                      ...prev,
                      targetRole: e.target.value,
                    }))
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white"
                  placeholder="e.g. Product Manager"
                />
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowProfileEditor(false)}
                className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                disabled={isSaving}
                className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {isSaving ? 'Saving...' : 'Save changes'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Navbar;
