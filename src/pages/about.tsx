import { Card }   from "@/components/ui/card";
export default function AboutPage(){
    return(
        <>
        <div className="mt-5 text-blue-900 text-shadow-md text-5xl font-bold">
            <p>Favorite Albums</p>
            </div>
            <main className="flex-1">
        <section className="max-w-7xl mx-auto px-4 items-center sm:px-6 lg:px-8 py-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          <Card title="SOS(Deluxe):LANA" description="SZA" buttonLabel="Click Me" buttonVariant="primary" imageSrc="/images/lana.jpeg" imageAlt="Album1 Cover" />
          <Card title="Ctrl" description="SZA" buttonLabel="Click Me" buttonVariant="secondary" imageSrc="/public/images/ctrl.jpeg" imageAlt="Album2 Cover"/>
          <Card title="DAWN FM" description="The Weeknd" buttonLabel="Click Me" buttonVariant="tertiary" imageSrc="/public/images/dawnfm.jpeg" imageAlt="Album3 Cover" />
        </section>
      </main>
        
        </>
    )
}