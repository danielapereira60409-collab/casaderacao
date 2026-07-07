import Image from "next/image";
import Link from "next/link";
import {
  PawPrint,
  Truck,
  ShieldCheck,
  Heart,
  ShoppingBag,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react";

const produtos = [
  {
    nome: "Ração Premium para Cães",
    preco: "A partir de R$ 89,90",
    imagem: 'racao.avif'
  },
  {
    nome: "Ração para Gatos",
    preco: "A partir de R$ 69,90",
    imagem:'racao2.avif'
    
  },
  {
    nome: "Petiscos Naturais",
    preco: "R$ 19,90",
    imagem:'OIP.webp'
      
  },
  {
    nome: "Acessórios Pet",
    preco: "Consulte ofertas",
    imagem:'acessorios.jpg'
  },
];

export default function Home() {
  return (
    <main className="bg-gray-100 text-gray-800">

      {/* HERO */}

      <section className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 flex items-center">

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

          <div>

            <span className="text-green-700 font-bold">
              🐾 Amor e cuidado para seu melhor amigo
            </span>

            <h1 className="text-5xl lg:text-6xl font-black mt-5 leading-tight">

              Tudo para o seu pet em um só lugar

              <span className="block text-green-500">
                Casa de Ração Borges
              </span>

            </h1>


            <p className="mt-6 text-lg text-gray-600 leading-8">

              Rações, acessórios e produtos selecionados para cães,
              gatos e outros animais. Qualidade, preço justo e atendimento
              de quem entende de pets.

            </p>


            <div className="flex gap-4 mt-8 flex-wrap">


              <Link
                href="https://wa.me/5500000000000"
                className="bg-green-700 text-white px-8 py-4 rounded-full flex items-center gap-2 font-semibold hover:bg-green-800 transition"
              >

                Comprar pelo WhatsApp
                <ArrowRight size={18}/>

              </Link>


              <Link
                href="#produtos"
                className="border-2 border-green-700 text-green-700 px-8 py-4 rounded-full"
              >

                Ver produtos

              </Link>


            </div>

          </div>


          <div>

            <Image
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=900"
              width={700}
              height={700}
              alt="Cachorro feliz"
              className="rounded-3xl shadow-2xl"
            />

          </div>


        </div>

      </section>



      {/* BENEFÍCIOS */}

      <section className="py-20 bg-green-50">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">


          <div className="bg-white p-8 rounded-3xl shadow">

            <PawPrint className="text-green-700"/>

            <h3 className="font-bold text-xl mt-4">
              Amor pelos animais
            </h3>

          </div>


          <div className="bg-white p-8 rounded-3xl shadow">

            <Truck className="text-green-700"/>

            <h3 className="font-bold text-xl mt-4">
              Entrega rápida
            </h3>

          </div>


          <div className="bg-white p-8 rounded-3xl shadow">

            <ShieldCheck className="text-green-700"/>

            <h3 className="font-bold text-xl mt-4">
              Produtos confiáveis
            </h3>

          </div>


          <div className="bg-white p-8 rounded-3xl shadow">

            <Heart className="text-green-700"/>

            <h3 className="font-bold text-xl mt-4">
              Cuidado e carinho
            </h3>

          </div>


        </div>

      </section>



      {/* PRODUTOS */}

      <section id="produtos" className="py-24">


        <div className="max-w-7xl mx-auto px-6">


          <h2 className="text-4xl font-black text-center mb-12">

            Produtos em destaque

          </h2>


          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">


            {produtos.map((produto,index)=>(

              <div
                key={index}
                className="rounded-3xl overflow-hidden shadow-xl hover:-translate-y-2 transition"
              >

                <img
                  src={produto.imagem}
                  alt={produto.nome}
                  className="h-60 w-full object-cover"
                />


                <div className="p-6">


                  <h3 className="font-bold text-xl">
                    {produto.nome}
                  </h3>


                  <p className="text-green-700 font-bold mt-3">
                    {produto.preco}
                  </p>


                  <button className="mt-5 w-full bg-green-700 text-white py-3 rounded-xl hover:bg-green-800">

                    Pedir agora

                  </button>


                </div>


              </div>


            ))}


          </div>


        </div>


      </section>



      {/* BANNER */}

      <section className="py-24 bg-green-700 text-white text-center">


        <h2 className="text-5xl font-black">

          Seu pet merece o melhor ❤️

        </h2>


        <p className="text-xl mt-5">

          Faça seu pedido e receba em casa.

        </p>


        <Link
          href="https://wa.me/5500000000000"
          className="inline-block mt-8 bg-white text-green-700 px-10 py-4 rounded-full font-bold"
        >

          Pedir agora

        </Link>


      </section>



      {/* CONTATO */}

      <section className="py-20 bg-gray-100 text-center">


        <h2 className="text-4xl font-bold">
          Visite nossa loja
        </h2>


        <div className="mt-8 space-y-5">


          <p className="flex justify-center gap-3">
            <MapPin/>
            Rua da Loja, 123
          </p>


          <p className="flex justify-center gap-3">
            <Phone/>
            (35) 99999-9999
          </p>


          <p className="flex justify-center gap-3">
            <Clock/>
            Segunda a Sábado - 08h às 18h
          </p>


        </div>


      </section>



      {/* FOOTER */}

      <footer className="bg-green-950 text-white text-center py-8">


        <h2 className="text-2xl font-bold">
          🐾 Casa de Ração
        </h2>


        <p className="mt-3">
          Cuidando do seu melhor amigo todos os dias.
        </p>


      </footer>


    </main>
  );
}