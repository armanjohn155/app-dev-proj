import { Button } from "@/components/ui/button";

type CardProps = {
  title: string;
  description: string;
  buttonLabel: string;
  buttonVariant?: "primary" | "secondary" | "tertiary";
  imageSrc: string;
  imageAlt: string;
  to:string;
};

export function Card({ title, description, buttonLabel, buttonVariant = "primary", imageSrc, imageAlt="" }: CardProps) {
  return (
    <div className="relative rounded-lg overflow-hidden shadow-lg h-96">
    
        <img
          src={imageSrc} alt={imageAlt || title} className="absolute inset-0 w-full h-full object-cover"
        />
    
        
        <div className="absolute bottom-0 left-0 right-0 p-4">
         <div className="absolute bottom-0 left-0 right-0 bg-white/20 backdrop-blur-md border-t border-white/30 p-4">
        <h3 className="text-lg font-bold mb-1 text-white">{title}</h3>
            <p className="text-sm text-white/80 line-clamp-2">{description}</p>
            <Button variant={buttonVariant} className="w-full">{buttonLabel}</Button>
      </div>
    </div>
    </div>

    
  );
}