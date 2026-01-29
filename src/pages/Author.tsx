import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  useCreateAuthorMutation,
  useDeleteAuthorMutation,
  useGetAllAuthorsQuery,
  useUpdateAuthorMutation,
} from "@/store/apiSlice";
import { toast } from "sonner";

export default function Author() {
  const { data, isLoading } = useGetAllAuthorsQuery();
  const [createAuthor] = useCreateAuthorMutation();
  const [updateAuthor] = useUpdateAuthorMutation();
  const [deleteAuthor] = useDeleteAuthorMutation();

  // create / edit state
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const resetForm = () => {
    setName("");
    setEmail("");
    setAddress("");
    setEditingId(null);
  };

  const handleSubmit = async () => {
    try {
      if (editingId) {
        await updateAuthor({
          author_id: editingId,
          name,
          email,
          address,
        }).unwrap();

        toast.success("Author updated successfully ✅");
      } else {
        await createAuthor({ name, email, address }).unwrap();

        toast.success("Author created successfully 🎉");
      }

      resetForm();
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleEdit = (author: any) => {
    setEditingId(author.author_id);
    setName(author.name);
    setEmail(author.email);
    setAddress(author.address);
  };

  const handleDelete = async (author_id: number) => {
    await deleteAuthor(author_id).unwrap();
    toast.success("Author deleted 🗑️");
  };

  return (
    <div className="min-h-screen p-6 bg-white">
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Create / Update */}
        <Card>
          <CardHeader>
            <CardTitle>
              {editingId ? "Update Author" : "Create Author"}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              placeholder="Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <Button onClick={handleSubmit}>
              {editingId ? "Update" : "Add"}
            </Button>
            {editingId && (
              <Button variant="secondary" onClick={resetForm}>
                Cancel
              </Button>
            )}
          </CardContent>
        </Card>

        {/* List */}
        <Card>
          <CardHeader>
            <CardTitle>Authors</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p>Loading...</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Address</TableHead>
                    <TableHead className="w-[160px]" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.data.authors.map((a) => (
                    <TableRow key={a.author_id}>
                      <TableCell>{a.name}</TableCell>
                      <TableCell>{a.email}</TableCell>
                      <TableCell>{a.address}</TableCell>
                      <TableCell className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(a)}
                        >
                          Edit
                        </Button>

                        {/* Delete confirmation */}
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="destructive">
                              Delete
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>
                                Delete this author?
                              </DialogTitle>
                            </DialogHeader>
                            <p className="text-sm text-muted-foreground">
                              This action cannot be undone.
                            </p>
                            <DialogFooter>
                              <DialogClose asChild>
                                <Button variant="secondary">Cancel</Button>
                              </DialogClose>

                              <DialogClose asChild>
                                <Button
                                  variant="destructive"
                                  onClick={() => handleDelete(a.author_id)}
                                >
                                  Confirm
                                </Button>
                              </DialogClose>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
