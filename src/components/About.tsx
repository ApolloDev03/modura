import Image from "next/image";
import {
    DraftingCompass,
} from "lucide-react";

import about_building from "../app/(website)/assets/images/about-building.jpeg";
import blueprint from "../app/(website)/assets/images/blueprint.jpeg";
import AnimatedButton from "./AnimatedButton";


export default function About() {

    return (

        <section className="relative overflow-hidden bg-white py-16">



            <div className="
mx-auto
max-w-7xl
px-6
lg:px-10
">


                <div className="
grid
items-center
gap-12
lg:grid-cols-2
">





                    {/* LEFT */}

                    <div className="
relative
h-[500px]
">



                        {/* Main Image */}

                        <div className="
absolute
left-16
top-0
h-[390px]
w-[450px]
overflow-hidden
clip-main
">


                            <Image

                                src={about_building}

                                alt="building"

                                fill

                                className="
object-cover
"

                            />


                        </div>





                        {/* Blueprint */}

                        <div className="
absolute
bottom-5
left-5
h-[170px]
w-[220px]
overflow-hidden
border-8
border-white
shadow-xl
clip-blueprint
">


                            <Image

                                src={blueprint}

                                alt="blueprint"

                                fill

                                className="object-cover"

                            />


                        </div>





                    </div>







                    {/* RIGHT */}


                    <div>


                        <div className="
flex
items-center
gap-3
uppercase
tracking-[5px]
text-xs
font-bold
text-MVNL-secondary
mb-4
">
                            <DraftingCompass
                                size={24}
                                className="
text-MVNL-secondary
"
                            />

                            About Us

                        </div>





                        <h2 className="
mt-4
font-heading
text-lg
lg:text-5xl
font-semibold
text-MVNL-primary
">


                            Building Tomorrow

                            <br />

                            <span className="
text-MVNL-secondary
">

                                Through Smart Design

                            </span>


                        </h2>






                        <p className="
mt-6
max-w-xl
leading-8
font-body
text-MVNL-gray-600
">


                            MVNL Architectural and Structural Engineering is a multidisciplinary
                            architecture and engineering consultancy
                            delivering innovative solutions across
                            Architecture, BIM, Structural Design and
                            Project Management.


                            <br /><br />


                            We combine creativity, technology and
                            technical expertise to create functional,
                            sustainable and future-ready spaces.


                        </p>

                        <div
                            className="
        hero-button
        mt-8
        w-fit
    "
                        >
                            <AnimatedButton
                                href="/company#about"
                                title="Learn More"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )

}