import { useCallback, useEffect, useMemo, useState } from 'react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Label } from '../../components/ui/label';
import { Plus, Search, Edit, Trash2, Package } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Photo } from '../../components/ui/photo';
import { toast } from 'sonner';
import {
  createListing,
  deleteProduct,
  getInventory,
  getMyMerchants,
  updateProduct,
  type InventoryResponse,
} from '../../api/merchant';

type Form = { name: string; category: string; price: number; stock: number; description: string };

const BLANK: Form = { name: '', category: 'Vegetables', price: 0, stock: 0, description: '' };
const BASE_CATEGORIES = ['Vegetables', 'Grains', 'Groceries', 'Pulses', 'Household', 'Electronics', 'Dairy', 'Other'];

export default function ProductManagement() {
  const [merchantId, setMerchantId] = useState<number | null>(null);
  const [products, setProducts] = useState<InventoryResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<InventoryResponse | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<InventoryResponse | null>(null);
  const [form, setForm] = useState<Form>(BLANK);

  const load = useCallback(async () => {
    try {
      const mine = await getMyMerchants();
      if (mine.length === 0) {
        setMerchantId(null);
        setProducts([]);
        return;
      }
      setMerchantId(mine[0].id);
      setProducts(await getInventory(mine[0].id));
    } catch {
      toast.error('Could not load your products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const categories = useMemo(() => ['all', ...Array.from(new Set(products.map((p) => p.category)))], [products]);
  const formCategories = useMemo(() => Array.from(new Set([...BASE_CATEGORIES, ...products.map((p) => p.category)])), [products]);

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchCat = categoryFilter === 'all' || p.category === categoryFilter;
        return matchSearch && matchCat;
      }),
    [products, search, categoryFilter],
  );

  const stats = useMemo(
    () => ({
      total: products.length,
      active: products.filter((p) => p.quantity > 0).length,
      lowStock: products.filter((p) => p.quantity > 0 && p.quantity < 20).length,
      outOfStock: products.filter((p) => p.quantity === 0).length,
    }),
    [products],
  );

  const validate = () => {
    if (!form.name.trim()) {
      toast.error('Product name is required');
      return false;
    }
    if (form.price <= 0) {
      toast.error('Price must be greater than 0');
      return false;
    }
    return true;
  };

  const run = async (work: () => Promise<void>, ok: string) => {
    setSaving(true);
    try {
      await work();
      await load();
      toast.success(ok);
      return true;
    } catch (e: any) {
      toast.error(e?.message || 'That did not work. Please try again.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const input = () => ({ name: form.name.trim(), category: form.category, description: form.description.trim() || undefined, price: form.price, quantity: form.stock });

  const handleAdd = async () => {
    if (!validate() || merchantId == null) return;
    if (await run(() => createListing(merchantId, input()), `"${form.name}" added to your products`)) setAddOpen(false);
  };

  const openEdit = (p: InventoryResponse) => {
    setEditTarget(p);
    setForm({ name: p.name, category: p.category, price: p.price, stock: p.quantity, description: p.description });
  };

  const handleEdit = async () => {
    if (!editTarget || !validate()) return;
    if (await run(() => updateProduct(editTarget.id, input()), `"${form.name}" updated successfully`)) setEditTarget(null);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    if (await run(() => deleteProduct(target.id), `"${target.name}" removed from products`)) setDeleteTarget(null);
  };

  const FormFields = () => (
    <div className="space-y-4">
      <div>
        <Label>Product Name</Label>
        <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. Fresh Tomatoes 1kg" />
      </div>
      <div>
        <Label>Category</Label>
        <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {formCategories.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Price (USD)</Label>
          <Input type="number" min={0} step={0.01} value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: parseFloat(e.target.value) || 0 }))} />
        </div>
        <div>
          <Label>Stock (units)</Label>
          <Input type="number" min={0} value={form.stock} onChange={(e) => setForm((f) => ({ ...f, stock: parseInt(e.target.value) || 0 }))} />
        </div>
      </div>
      <div>
        <Label>Description</Label>
        <Input value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="Optional" />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Product Management</h1>
          <p className="text-muted-foreground">Manage your inventory and product listings</p>
        </div>
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button
              size="lg"
              className="gap-2"
              disabled={merchantId == null}
              onClick={() => {
                setForm(BLANK);
                setAddOpen(true);
              }}
            >
              <Plus className="w-5 h-5" /> Add Product
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
            </DialogHeader>
            <FormFields />
            <div className="flex gap-3 mt-2">
              <Button variant="outline" className="flex-1" onClick={() => setAddOpen(false)}>
                Cancel
              </Button>
              <Button className="flex-1" onClick={handleAdd} disabled={saving}>
                {saving ? 'Saving…' : 'Add Product'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { label: 'Total Products', value: stats.total, color: '' },
          { label: 'In Stock', value: stats.active, color: 'text-success' },
          { label: 'Low Stock', value: stats.lowStock, color: 'text-destructive' },
          { label: 'Out of Stock', value: stats.outOfStock, color: '' },
        ].map((s) => (
          <Card key={s.label} className="p-6">
            <p className="text-sm text-muted-foreground mb-2">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input type="search" placeholder="Search products..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c === 'all' ? 'All Categories' : c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        ) : merchantId == null ? (
          <div className="text-center py-12 text-muted-foreground">
            <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p>No shop is linked to this account yet.</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p>No products found. Try a different search.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Photo src={product.imageUrl} alt={product.name} className="w-12 h-12 rounded-2xl object-cover bg-muted flex-shrink-0" />
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">{product.sizeLabel ? `${product.sizeLabel} · ` : ''}ID: #{product.id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{product.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <p className="font-bold">${product.price.toFixed(2)}</p>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={
                        product.quantity === 0
                          ? 'bg-destructive/10 text-destructive'
                          : product.quantity < 20
                            ? 'bg-accent/10 text-accent'
                            : 'bg-success/10 text-success'
                      }
                    >
                      {product.quantity} units
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Dialog open={editTarget?.id === product.id} onOpenChange={(open) => !open && setEditTarget(null)}>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="ghost" aria-label={`Edit ${product.name}`} onClick={() => openEdit(product)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Edit Product</DialogTitle>
                          </DialogHeader>
                          <FormFields />
                          <div className="flex gap-3 mt-2">
                            <Button variant="outline" className="flex-1" onClick={() => setEditTarget(null)}>
                              Cancel
                            </Button>
                            <Button className="flex-1" onClick={handleEdit} disabled={saving}>
                              {saving ? 'Saving…' : 'Save Changes'}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Dialog open={deleteTarget?.id === product.id} onOpenChange={(open) => !open && setDeleteTarget(null)}>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="ghost" className="text-destructive" aria-label={`Delete ${product.name}`} onClick={() => setDeleteTarget(product)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Delete Product</DialogTitle>
                          </DialogHeader>
                          <p className="text-muted-foreground">
                            Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? This action cannot be undone.
                          </p>
                          <div className="flex gap-3 mt-4">
                            <Button variant="outline" className="flex-1" onClick={() => setDeleteTarget(null)}>
                              Cancel
                            </Button>
                            <Button variant="destructive" className="flex-1" onClick={handleDelete} disabled={saving}>
                              {saving ? 'Deleting…' : 'Delete'}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
}