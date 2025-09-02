import React from "react";
import Image from "next/image";

export default function Article() {
  return (
    <div className="max-w-[1540px] mx-auto px-6 py-12">
      <div
        className="max-w-[550px] mx-auto mb-10 bg-no-repeat bg-center bg-contain"
        style={{ backgroundImage: "url('/assets/brush.png')" }}
      >
        <p className="text-3xl md:text-5xl text-center font-bold text-[#257BC4] py-6">
          Ash & Pikachu Arrive in Pokémon Universe
        </p>
      </div>

      {/* small screens */}
      <section className="md:hidden">
        <p>
          Lorem ipsum dolor sit amet consectetur. Risus cursus nibh elementum
          ornare a aliquet ac. Feugiat scelerisque ultrices tempor facilisi
          tempus risus nunc. Proin quis morbi posuere nisl etiam scelerisque.
          Proin pretium gravida semper ut erat nisi. Pulvinar ac mattis porta
          amet et. Nisl urna non fames felis leo. Vitae pulvinar sed viverra sit
          pretium lorem elementum. Iaculis sit maecenas sodales mi convallis
          justo aliquam. Tincidunt semper ut ornare vivamus lectus.
        </p>
        <div className="grid grid-cols-3 gap-3">
          <div className="pt-10">
            <Image
              src="/assets/Image04.png"
              height={500}
              width={500}
              alt="Pikachu"
              className="w-full h-auto mb-4"
            />
          </div>
          <div className="">
            <Image
              src="/assets/Image03.png"
              height={500}
              width={500}
              alt="Pikachu"
              className="w-full h-auto mb-4"
            />
            <Image
              src="/assets/Image02.png"
              height={500}
              width={500}
              alt="Pikachu"
              className="w-full h-auto mb-4"
            />
          </div>
          <div className="pt-10">
            <Image
              src="/assets/Image05.png"
              height={500}
              width={500}
              alt="Pikachu"
              className="w-full h-auto mb-4"
            />
            <Image
              src="/assets/Image01.png"
              height={500}
              width={500}
              alt="Pikachu"
              className="w-full h-auto mb-4"
            />
          </div>
        </div>
        <p>
          Lorem ipsum dolor sit amet consectetur. Risus cursus nibh elementum
          ornare a aliquet ac. Feugiat scelerisque ultrices tempor facilisi
          tempus risus nunc. Proin quis morbi posuere nisl etiam scelerisque.
          Proin pretium gravida semper ut erat nisi. Pulvinar ac mattis porta
          amet et. Nisl urna non fames felis leo. Vitae pulvinar sed viverra sit
          pretium lorem elementum. Iaculis sit maecenas sodales mi convallis
          justo aliquam. Tincidunt semper ut ornare vivamus lectus.
        </p>
      </section>

      {/* medium+ screens */}
      <section className="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-4">
        <article className="space-y-4">
          <div className="flex flex-col float-right">
            <Image
              src="/assets/Image03.png"
              height={500}
              width={500}
              alt="Pikachu"
              className="w-52 h-auto mb-4 mt-2"
            />
            <Image
              src="/assets/Image02.png"
              height={500}
              width={500}
              alt="Pikachu"
              className="w-52 h-auto mb-4"
            />
          </div>
          <p>
            Lorem ipsum dolor sit amet consectetur. Risus cursus nibh elementum
            ornare a aliquet ac. Feugiat scelerisque ultrices tempor facilisi
            tempus risus nunc. Proin quis morbi posuere nisl etiam scelerisque.
            Proin pretium gravida semper ut erat nisi. Pulvinar ac mattis porta
            amet et. Nisl urna non fames felis leo. Vitae pulvinar sed viverra
            sit pretium lorem elementum. Iaculis sit maecenas sodales mi
            convallis justo aliquam. Tincidunt semper ut ornare vivamus lectus.
          </p>
          <section>
            <Image
              src="/assets/Image04.png"
              height={500}
              width={500}
              alt="Pikachu"
              className="w-52 h-auto mr-4 mb-4 float-right mt-2"
            />
            <p>
              Lorem ipsum dolor sit amet consectetur. Turpis integer massa
              consectetur sed enim quis viverra. Vestibulum eu nibh dolor
              semper. Nisl feugiat quis nec odio pulvinar feugiat velit. Nulla
              massa sit morbi morbi. Tortor viverra eget lacus feugiat. Tempus
              vitae vitae orci at ultrices nisi diam faucibus. Ultricies in
              cursus volutpat aliquam turpis urna in sed. Hendrerit arcu sit
              lectus adipiscing egestas semper nunc. Ante consectetur id congue
              pulvinar libero tristique et orci. Platea convallis dictum dui
              augue. Tincidunt mattis urna sit semper sed duis feugiat mi.
            </p>
          </section>
          <p>
            Lorem ipsum dolor sit amet consectetur. Tincidunt at cras tortor non
            volutpat quisque facilisis. Ultricies consequat sed vitae ac. Nisl
            eu nam id lectus tellus sit egestas. Orci iaculis et vehicula nisi
            facilisi neque lorem. In vulputate feugiat lobortis eros viverra.
            Turpis viverra vel fames enim tortor. Scelerisque dictumst aliquam
            gravida eget ut accumsan. A est dis platea vitae blandit quis.
            Ultricies ac at urna vel morbi diam. Donec ut sit sit et. Etiam cum
            faucibus eu elementum ut fermentum in cursus.{" "}
          </p>
          <p>
            At a enim parturient id. Suspendisse ullamcorper fermentum accumsan
            diam tellus. Nibh pretium ultrices scelerisque dolor at etiam lectus
            gravida sed. Sit in turpis suspendisse et aliquam. Vulputate sit
            phasellus proin eget arcu. Enim nec ante velit erat nibh nunc amet.
            Tellus at sit imperdiet non. Cras dictum curabitur urna mauris in.
            Ut dui odio sagittis ut imperdiet ultricies mauris ac. A sit id
            etiam vitae non posuere tristique.
          </p>
        </article>
        <article className="space-y-4">
          <p>
            Lorem ipsum dolor sit amet consectetur. Risus cursus nibh elementum
            ornare a aliquet ac. Feugiat scelerisque ultrices tempor facilisi
            tempus risus nunc. Proin quis morbi posuere nisl etiam scelerisque.
            Proin pretium gravida semper ut erat nisi. Pulvinar ac mattis porta
            amet et. Nisl urna non fames felis leo. Vitae pulvinar sed viverra .
          </p>
          <section className="flex ">
            <Image
              src="/assets/Image05.png"
              height={500}
              width={500}
              alt="Pikachu"
              className="w-52 h-auto mr-4 mt-2"
            />
            <p>
              Lorem ipsum dolor sit amet consectetur. Turpis integer massa
              consectetur sed enim quis viverra. Vestibulum eu nibh dolor
              semper. Nisl feugiat quis nec odio pulvinar feugiat velit. Nulla
              massa sit morbi morbi. Tortor viverra eget lacus feugiat. Tempus
              vitae vitae orci at ultrices nisi diam faucibus. Ultricies in
              cursus volutpat aliquam turpis urna in sed. Hendrerit arcu sit
              lectus adipiscing egestas semper nunc. Ante consectetur id congue
              pulvinar libero tristique et orci. Platea convallis dictum dui
              augue. Tincidunt mattis urna sit semper sed duis feugiat mi.Ante
              consectetur id congue
            </p>
          </section>
          <section className="flex ">
            <Image
              src="/assets/Image01.png"
              height={500}
              width={500}
              alt="Pikachu"
              className="w-52 h-auto mr-4 mt-2"
            />
            <p>
              Lorem ipsum dolor sit amet consectetur. Turpis integer massa
              consectetur sed enim quis viverra. Vestibulum eu nibh dolor
              semper. Nisl feugiat quis nec odio pulvinar feugiat velit. Nulla
              massa sit morbi morbi. Tortor viverra eget lacus feugiat. Tempus
              vitae vitae orci at ultrices nisi diam faucibus. Ultricies in
              cursus volutpat aliquam turpis urna in sed. Hendrerit arcu sit
              lectus adipiscing egestas semper nunc. Ante consectetur id congue
              pulvinar libero tristique et orci. Platea convallis dictum dui
              augue. Tincidunt mattis urna sit semper sed duis feugiat mi.Ante
              consectetur id congue
            </p>
          </section>
          <p>
            At a enim parturient id. Suspendisse ullamcorper fermentum accumsan
            diam tellus. Nibh pretium ultrices scelerisque dolor at etiam lectus
            gravida sed. Sit in turpis suspendisse et aliquam. At a enim
            parturient id. Suspendisse ullamcorper fermentum accumsan diam
            tellus. Nibh pretium ultrices scelerisque dolor at etiam lectus
            gravida sed. Sit in turpis suspendisse et aliquam. Vulputate sit
            phasellus proin eget arcu. Enim nec ante velit erat nibh nunc amet.
            Tellus at sit imperdiet non. Cras dictum curabitur urna mauris in.
            Ut dui odio sagittis ut imperdiet ultricies mauris ac. A sit id
            etiam vitae non posuere tristique. Morbi sit mi sed nam amet
            tristique tellus. Sed quam aliquam pharetra.
          </p>
        </article>
      </section>
    </div>
  );
}
