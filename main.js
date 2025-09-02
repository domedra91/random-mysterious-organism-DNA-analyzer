// Returns a random DNA base
const returnRandBase = () => {
  const dnaBases = ['A', 'T', 'C', 'G']
  return dnaBases[Math.floor(Math.random() * 4)] 
}

// Returns a random single strand of DNA containing 15 bases
const mockUpStrand = () => {
  const newStrand = []
  for (let i = 0; i < 15; i++) {
    newStrand.push(returnRandBase())
  }
  return newStrand
}

//create a factory function with two parameters
const pAequorFactory = (number, array = []) => {
  return {
    specimenNum: number,
    dna: array,

// simulate a mutation of a random DNA base
  mutate() {
  const randIdx = Math.floor(Math.random() * this.dna.length);
  console.log(this.dna);
  let newBase = returnRandBase();
  while (this.dna[randIdx] === newBase) {
    newBase = returnRandBase();
  }  {
    this.dna[randIdx] = newBase;
  }
  return this.dna;
  },

//compare two organisms and find their % match
  compareDNA(organism2) {
    let match = 0;
    for (element in this.dna) {
      if (this.dna[element] === organism2.dna[element]) {
        match ++;
      }
    }

    let percentage = ((15-match)/15) * 100;
      return `Specimen #1 and specimen #2 have ${percentage.toFixed(2)}% in common.`
    },

//based on minimum 60% survival rate for DNA bases with G or C... created this method to determine likelihood of survival
    willLikelySurvive() {
      let gCount = 0;
      let cCount = 0;
      for (element in this.dna) {
        switch (this.dna[element]) {
          case 'G': 
          gCount ++;
    
          break;

          case 'C':
          cCount ++;
          break;

          default:
          break;
        }
      }

      let survivalRate = ((gCount + cCount)/15);
  
      if (survivalRate >= 0.6) {
        return true;
      } else {
        return false;
      }
    }
  }


  }

//objects created and methods tested.
//const organism = pAequorFactory(1, mockUpStrand());
//const organism2 = pAequorFactory(3, mockUpStrand());
//console.log(organism.mutate());
//console.log(organism2.mutate());
//console.log(organism.compareDNA(organism2));
//console.log(organism.willLikelySurvive());


//project asked to create 30 instances of DNA with likelihood of survival

let survArray = [];
let arrCount = 0;

while (survArray.length < 30) {
  const organism = pAequorFactory(arrCount, mockUpStrand());
  if (organism.willLikelySurvive()) {
    survArray.push({specimenNum: organism.specimenNum, dna: organism.dna});
    arrCount ++;
  } else {
    arrCount ++;
  }
}

//printed array
console.log(survArray.length);
console.log(survArray);