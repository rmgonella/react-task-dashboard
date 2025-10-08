import { useState, useEffect } from 'react';
import { Layout } from '@/components/Layout';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { User, Mail, Calendar, Shield, CheckCircle2, AlertCircle, Save } from 'lucide-react';
import api from '@/services/api';
import './Perfil.css';

export const Perfil = () => {
  const { user, login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [editing, setEditing] = useState(false);
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    current_password: '',
    new_password: '',
    confirm_password: ''
  });

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || '',
        email: user.email || ''
      }));
    }
  }, [user]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      setError('O nome é obrigatório');
      return;
    }

    if (formData.new_password && formData.new_password !== formData.confirm_password) {
      setError('As senhas não coincidem');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const updateData = {
        name: formData.name,
        email: formData.email
      };

      if (formData.new_password) {
        updateData.current_password = formData.current_password;
        updateData.new_password = formData.new_password;
      }

      const response = await api.updateProfile(updateData);
      
      // Atualizar contexto de autenticação
      if (response.user) {
        const token = localStorage.getItem('token');
        login(response.user, token);
      }

      setSuccess(true);
      setEditing(false);
      
      // Limpar campos de senha
      setFormData(prev => ({
        ...prev,
        current_password: '',
        new_password: '',
        confirm_password: ''
      }));

      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err.message || 'Erro ao atualizar perfil. Tente novamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Perfil</h2>
          <p className="text-muted-foreground mt-1">
            Gerencie suas informações pessoais e configurações
          </p>
        </div>

        {/* Success Alert */}
        {success && (
          <Alert className="border-green-500 bg-green-50 dark:bg-green-950 animate-fade-in">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-600 dark:text-green-400">
              Perfil atualizado com sucesso!
            </AlertDescription>
          </Alert>
        )}

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="animate-fade-in">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          {/* Profile Card */}
          <Card className="md:col-span-1 profile-card">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <Avatar className="h-24 w-24 border-4 border-primary/10">
                  <AvatarFallback className="text-2xl font-bold bg-primary/10 text-primary">
                    {getInitials(user?.name)}
                  </AvatarFallback>
                </Avatar>
                
                <div>
                  <h3 className="text-xl font-bold">{user?.name}</h3>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>

                <div className="w-full pt-4 space-y-2 text-sm">
                  <div className="flex items-center justify-between p-2 rounded bg-muted/50">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      Função
                    </span>
                    <span className="font-medium">{user?.role || 'Usuário'}</span>
                  </div>
                  
                  {user?.created_at && (
                    <div className="flex items-center justify-between p-2 rounded bg-muted/50">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Membro desde
                      </span>
                      <span className="font-medium">
                        {new Date(user.created_at).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Edit Form */}
          <Card className="md:col-span-2 form-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Informações Pessoais
                  </CardTitle>
                  <CardDescription>
                    Atualize seus dados e senha
                  </CardDescription>
                </div>
                {!editing && (
                  <Button 
                    variant="outline"
                    onClick={() => setEditing(true)}
                  >
                    Editar
                  </Button>
                )}
              </div>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nome */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    Nome Completo
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    disabled={!editing || loading}
                    className="h-11"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    E-mail
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      disabled={!editing || loading}
                      className="pl-10 h-11"
                    />
                  </div>
                </div>

                {editing && (
                  <>
                    <div className="border-t pt-6">
                      <h4 className="font-semibold mb-4">Alterar Senha (opcional)</h4>
                      
                      {/* Senha Atual */}
                      <div className="space-y-2 mb-4">
                        <Label htmlFor="current_password" className="text-sm font-medium">
                          Senha Atual
                        </Label>
                        <Input
                          id="current_password"
                          type="password"
                          placeholder="Digite sua senha atual"
                          value={formData.current_password}
                          onChange={(e) => handleChange('current_password', e.target.value)}
                          disabled={loading}
                          className="h-11"
                        />
                      </div>

                      {/* Nova Senha */}
                      <div className="space-y-2 mb-4">
                        <Label htmlFor="new_password" className="text-sm font-medium">
                          Nova Senha
                        </Label>
                        <Input
                          id="new_password"
                          type="password"
                          placeholder="Digite a nova senha"
                          value={formData.new_password}
                          onChange={(e) => handleChange('new_password', e.target.value)}
                          disabled={loading}
                          className="h-11"
                        />
                      </div>

                      {/* Confirmar Senha */}
                      <div className="space-y-2">
                        <Label htmlFor="confirm_password" className="text-sm font-medium">
                          Confirmar Nova Senha
                        </Label>
                        <Input
                          id="confirm_password"
                          type="password"
                          placeholder="Confirme a nova senha"
                          value={formData.confirm_password}
                          onChange={(e) => handleChange('confirm_password', e.target.value)}
                          disabled={loading}
                          className="h-11"
                        />
                      </div>
                    </div>

                    {/* Botões */}
                    <div className="flex gap-3 pt-4">
                      <Button 
                        type="submit" 
                        className="flex-1 h-11"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Salvando...
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4 mr-2" />
                            Salvar Alterações
                          </>
                        )}
                      </Button>
                      
                      <Button 
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setEditing(false);
                          setFormData({
                            name: user?.name || '',
                            email: user?.email || '',
                            current_password: '',
                            new_password: '',
                            confirm_password: ''
                          });
                          setError('');
                        }}
                        disabled={loading}
                        className="flex-1 h-11"
                      >
                        Cancelar
                      </Button>
                    </div>
                  </>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};
