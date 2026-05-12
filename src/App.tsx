import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProfileAndreyParamoshin, ProfileAuthor } from './pages/profiles';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/author" replace />} />

        <Route path="/author" element={<ProfileAuthor />} />
        <Route path="/AndreyParamoshin" element={<ProfileAndreyParamoshin />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
