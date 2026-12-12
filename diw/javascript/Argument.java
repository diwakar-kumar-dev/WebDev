public class Argument {
    public static int Man (int a, int b, int c){
//        if (a>=b && a>=c)System.out.println(a);
//        else if (b>=a && b>=c)System.out.println(b);
//        else System.out.println(c);
        if (a>=b && a>=c) return a;
        else if (b>=a && b>=c) return b;
        else return c ;
    }
    public static void main(String[] args) {
//        System.out.println("sum of  number");
//        Scanner sc = new Scanner(System.in);
//        System.out.println(Man(5,6,9));
        System.out.println(Man(5,6,0));
    }
}