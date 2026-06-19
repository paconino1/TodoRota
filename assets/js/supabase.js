/**
 * Supabase Mock Module
 * En un entorno real, aquí se inicializaría el cliente de Supabase usando el SDK:
 * import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'
 * const supabase = createClient('TU_URL', 'TU_KEY')
 */

// Mock de DB
let mockDB = {
    products: [
        {
            id: '1',
            title: 'Licuadora Profesional Ultra 1500W',
            description: 'Licuadora de alta potencia, ideal para smoothies y salsas.',
            price: 1299,
            category: 'Electrodomésticos',
            image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSuuf98S5LOX6ykkGaFenubtrW5wBlLtJ4k-D5_AXNCxhlnCmiJsfnNJjl7yEP9h2AHgaOGfNoJ5UKzami6vW6IARi_80lMe8H9A6owV_UM8b9wgVraYRZbMD6YtnlODU9rplNtrnzTBLWTfq2xozZmCyrZSCzBRR779VU9ku5sZ3s2wT1IPtDmO5uCdl2MXWroFRHvcxvLA7P8pwoCIcJVHdGVjsdNugQKdHR-734gCLu8eKQPitOOHly8YKFOp3BD3y_bOs8osA',
            stock: 10
        },
        {
            id: '2',
            title: 'Camiseta Básica Algodón Premium Blanca',
            description: 'Algodón 100% orgánico, corte slim.',
            price: 299,
            category: 'Ropa',
            image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOL9JeASKoBNQQ7_Tug4-9J-dJ2zw_BpKmW_8iqLEx4iVQl5nGmE6J8tn3hKK8DDCf28xwnEjmGgskkIwNJhxo5cc4492kxPwnCX4cuUyeUCzZGDNqG8EN59jC69hi3LtoO3sBfK9D5XA0sYZlLnd3A2kpy_G3569F5zB7Ojpy41-smAMSE52qWjCTXGyf9vT_Jv7IghCW0nw-x1Eu30dnkcPAcA3j3oE3DR-J2JXyjn32KoF07KSLCRf1qXOFCcwvmmaSqU66m-M',
            stock: 50
        }
    ],
    orders: [
        {
            id: '101',
            customer_data: { fullname: 'Juan Pérez', phone: '555-1234', address: 'Calle Principal 123' },
            items: [{ id: '1', title: 'Licuadora Profesional Ultra 1500W', quantity: 1, price: 1299 }],
            total: 1299,
            status: 'Pendiente',
            payment_method: 'bizum',
            created_at: new Date().toISOString()
        }
    ]
};

const SupabaseMock = {
    auth: {
        signInWithPassword: async ({ email, password }) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    if (email === 'admin@todorota.com' && password === 'admin123') {
                        resolve({ data: { user: { id: 'admin1' } }, error: null });
                    } else {
                        resolve({ data: null, error: { message: 'Credenciales inválidas' } });
                    }
                }, 500);
            });
        }
    },
    from: (table) => {
        return {
            select: async (query = '*') => {
                return new Promise(resolve => {
                    setTimeout(() => resolve({ data: mockDB[table], error: null }), 300);
                });
            },
            insert: async (data) => {
                return new Promise(resolve => {
                    setTimeout(() => {
                        const newId = Date.now().toString();
                        const newItem = { id: newId, ...data[0], created_at: new Date().toISOString() };
                        mockDB[table].push(newItem);
                        resolve({ data: [newItem], error: null });
                    }, 300);
                });
            },
            update: async (data) => {
                return {
                    eq: async (column, value) => {
                        return new Promise(resolve => {
                            setTimeout(() => {
                                const index = mockDB[table].findIndex(item => item[column] === value);
                                if (index !== -1) {
                                    mockDB[table][index] = { ...mockDB[table][index], ...data };
                                    resolve({ data: [mockDB[table][index]], error: null });
                                } else {
                                    resolve({ data: null, error: { message: 'No encontrado' } });
                                }
                            }, 300);
                        });
                    }
                }
            },
            delete: async () => {
                return {
                    eq: async (column, value) => {
                        return new Promise(resolve => {
                            setTimeout(() => {
                                mockDB[table] = mockDB[table].filter(item => item[column] !== value);
                                resolve({ data: null, error: null });
                            }, 300);
                        });
                    }
                }
            }
        }
    }
};

window.supabase = SupabaseMock;
