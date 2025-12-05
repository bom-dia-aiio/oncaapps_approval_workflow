import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import DataTable from '../components/DataTable';
import RequestModal from '../components/RequestModal';
import ActionModal from '../components/ActionModal';

interface Request {
  id: string;
  id_code: string;
  base: string;
  description: string;
  amount: string;
  status: string;
  created_at: string;
  requester: { id: string; username: string };
}

export default function Pending() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const [actionModal, setActionModal] = useState<{ type: string; request: Request } | null>(null);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await api.get('/requests');
      const allRequests = response.data;
      // Filtra apenas pendentes atribuídas ao aprovador logado
      const pending = allRequests.filter(
        (r: Request) => (r.status === 'PENDING' || r.status === 'NEEDS_INFO')
      );
      setRequests(pending);
    } catch (error) {
      showToast('Erro ao carregar solicitações', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (action: string, message?: string) => {
    if (!actionModal) return;

    try {
      await api.post(`/requests/${actionModal.request.id}/${action}`, { message });
      showToast('Ação realizada com sucesso!', 'success');
      setActionModal(null);
      fetchRequests();
    } catch (error: any) {
      showToast(error.response?.data?.error || 'Erro ao realizar ação', 'error');
    }
  };

  const handleClarify = async (request: Request) => {
    try {
      await api.post(`/requests/${request.id}/clarify`, {});
      showToast('Status alterado para "Esclarecer"!', 'success');
      fetchRequests();
    } catch (error: any) {
      showToast(error.response?.data?.error || 'Erro ao esclarecer solicitação', 'error');
    }
  };

  const canApprove = user?.role === 'APPROVER' || user?.role === 'ADMIN';
  const canCancel = user?.role === 'REQUESTER' || user?.role === 'ADMIN';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">Solicitações Pendentes</h1>
        <p className="text-text-muted">Gerencie as solicitações aguardando aprovação</p>
      </div>

      <DataTable
        data={requests}
        loading={loading}
        onRowClick={(request) => setSelectedRequest(request)}
        actions={
          canApprove
            ? [
                {
                  label: 'Aprovar',
                  onClick: (request) => setActionModal({ type: 'approve', request }),
                  className: 'text-green-400 hover:bg-green-500/10',
                },
                {
                  label: 'Esclarecer',
                  onClick: (request) => handleClarify(request),
                  className: 'text-yellow-400 hover:bg-yellow-500/10',
                },
                {
                  label: 'Rejeitar',
                  onClick: (request) => setActionModal({ type: 'reject', request }),
                  className: 'text-red-400 hover:bg-red-500/10',
                },
              ]
            : canCancel
            ? [
                {
                  label: 'Cancelar',
                  onClick: (request) => setActionModal({ type: 'cancel', request }),
                  className: 'text-red-400 hover:bg-red-500/10',
                },
              ]
            : []
        }
      />

      {selectedRequest && (
        <RequestModal
          requestId={selectedRequest.id}
          onClose={() => setSelectedRequest(null)}
          onUpdate={fetchRequests}
        />
      )}

      {actionModal && (
        <ActionModal
          type={actionModal.type}
          request={actionModal.request}
          onClose={() => setActionModal(null)}
          onConfirm={handleAction}
        />
      )}
    </div>
  );
}

