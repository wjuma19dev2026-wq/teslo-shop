interface CustomJumbotronProps {
  title: string;
  subTitle?: string;
}

function CustomJumbotron({
  title,
  subTitle = "Explora nuestro catálogo y encuentra lo que buscas",
}: CustomJumbotronProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="py-16 px-4 lg:px-8 bg-muted/30">
        <div className="container mx-auto text-center">
          <h1
            className="text-7xl lg:text-5xlxl font-light tracking-tight mb-6 font-montserrat"
            style={{ textTransform: "capitalize" }}
          >
            {title}
          </h1>
          <p className="text-md text-muted-foreground mb-8 max-w-2xl mx-auto font-montserrat">
            {subTitle}
          </p>
        </div>
      </section>
    </>
  );
}

export default CustomJumbotron;
