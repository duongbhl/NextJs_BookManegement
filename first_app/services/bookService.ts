import { supabase } from "@/lib/supabase_client";


export const getBooks = async () => {
    const { data, error } = await supabase.from('books').select('*');
    if (error) {
        throw new Error(error.message);
    }
    return data;
};

export const createBook = async (bookData: any) => {
    const { data, error } = await supabase.from('books').insert(bookData).select();
    if (error) {
        throw new Error(error.message);
    }
    return data?.[0] || null;
};

export const updateBook = async (id: string, bookData: any) => {
    const { data, error } = await supabase
        .from('books')
        .update(bookData)
        .eq('id', parseInt(id))
        .select();
    if (error) {
        throw new Error(error.message);
    }
    return data?.[0] || null;
};

export const deleteBook = async (id: string) => {
    const { error } = await supabase
        .from('books')
        .delete()
        .eq('id', parseInt(id));
    if (error) {
        throw new Error(error.message);
    }
};