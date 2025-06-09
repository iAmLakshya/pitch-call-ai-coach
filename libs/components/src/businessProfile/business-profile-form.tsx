import {
  BusinessInvestmentStage,
  BusinessProductStage,
  BusinessProfile,
  CreateBusinessProfileRequest,
} from '@/types';
import { Button } from '@/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/ui/form';
import { Input } from '@/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/ui/select';
import { Separator } from '@/ui/separator';
import { apiClient, ApiClient } from '@/utils/api-client';
import { zodResolver } from '@hookform/resolvers/zod';
import { MinusCircleIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

const FounderSchema = z.object({
  name: z.string().min(1, 'Founder name is required'),
  role: z.string().min(1, 'Founder role is required'),
  description: z.optional(z.string()),
});
const BusinessProfileSchema = z.object({
  name: z.string(),
  descriptionShort: z.string(),
  founders: FounderSchema.array(),
  investmentStage: z.nativeEnum(BusinessInvestmentStage),
  productStage: z.nativeEnum(BusinessProductStage),

  region: z.optional(z.string()),
  sector: z.optional(z.string()),
});

type BusinessProfileFormData = z.infer<typeof BusinessProfileSchema>;

interface BusinessProfileFormProps {
  onSuccess?: (data: BusinessProfile) => any;
}
export const BusinessProfileForm = ({
  onSuccess,
}: BusinessProfileFormProps) => {
  const [loading, setLoading] = useState(false);
  const form = useForm({
    resolver: zodResolver(BusinessProfileSchema),
    defaultValues: {
      name: '',
      descriptionShort: '',
      founders: [{ name: '', role: '' }],
      investmentStage: '' as any,
      productStage: '' as any,
      region: '',
      sector: '',
    },
  });

  const {
    fields: founderFields,
    append: appendFounder,
    remove: removeFounder,
  } = useFieldArray({ name: 'founders', control: form.control });

  const onSubmit = async (values: BusinessProfileFormData) => {
    try {
      setLoading(true);
      const response = await apiClient.post<
        CreateBusinessProfileRequest,
        BusinessProfile
      >('/me/business-profiles', values);

      toast.success(`New Business Profile for ${response.data?.name} created`);
      onSuccess?.(response.data);
    } catch (err: any) {
      console.error(err);
      toast.error(
        err?.message || 'There was an issue creating your business profile'
      );
    } finally {
      setLoading(false);
      form.reset();
    }
  };

  const handleAddFounder = () => {
    appendFounder({ name: '', role: '' });
  };
  return (
    <div>
      <Form {...form}>
        <form className="grid gap-5" onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name={'name'}
            render={({ field }) => (
              <FormItem className="grid gap-2">
                <FormLabel htmlFor="name">Name</FormLabel>
                <FormControl>
                  <Input
                    id="name"
                    placeholder="Startup name"
                    type="text"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name={'descriptionShort'}
            render={({ field }) => (
              <FormItem className="grid gap-2">
                <FormLabel htmlFor="descriptionShort">
                  One line description
                </FormLabel>
                <FormControl>
                  <Input
                    id="descriptionShort"
                    placeholder="One liner for your startup"
                    type="text"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex gap-5 flex-col sm:flex-row">
            <div className="flex-1">
              <FormField
                control={form.control}
                name={'productStage'}
                render={({ field }) => (
                  <FormItem className="grid gap-2 w-full">
                    <FormLabel htmlFor="productStage">Product Stage</FormLabel>

                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue
                            placeholder="Idea / MVP / Product"
                            className="w-full"
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.values(BusinessProductStage).map((stage) => (
                          <SelectItem key={stage} value={stage}>
                            {stage}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex-1">
              <FormField
                control={form.control}
                name={'investmentStage'}
                render={({ field }) => (
                  <FormItem className="grid gap-2">
                    <FormLabel htmlFor="investmentStage">
                      Investment Stage
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue
                            placeholder="Pre Seed / Seed / Series A ..."
                            className="w-full"
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.values(BusinessInvestmentStage).map((stage) => (
                          <SelectItem key={stage} value={stage}>
                            {stage}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <div className="flex gap-5 flex-col sm:flex-row">
            <div className="flex-1">
              <FormField
                control={form.control}
                name={'sector'}
                render={({ field }) => (
                  <FormItem className="grid gap-2">
                    <FormLabel htmlFor="sector">Sector</FormLabel>
                    <FormControl>
                      <Input
                        id="sector"
                        placeholder="Fintech / Edtech / Healthcare ..."
                        type="text"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex-1">
              <FormField
                control={form.control}
                name={'region'}
                render={({ field }) => (
                  <FormItem className="grid gap-2">
                    <FormLabel htmlFor="region">Geographic Region</FormLabel>
                    <FormControl>
                      <Input
                        id="region"
                        placeholder="APAC / EU / India / US ..."
                        type="text"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          <Separator />
          {founderFields?.length > 0
            ? founderFields.map((_, index) => (
                <div key={index} className=" gap-2 flex ">
                  <div className="flex-1">
                    <FormField
                      control={form.control}
                      name={`founders.${index}.name`}
                      render={({ field }) => (
                        <FormItem className="grid gap-2">
                          <FormLabel htmlFor={founderFields[index]?.id}>
                            {founderFields.length > 1
                              ? `Co-Founder ${index + 1}`
                              : 'Founder'}{' '}
                            Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Founder Name"
                              type="text"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="flex-1">
                    <FormField
                      control={form.control}
                      name={`founders.${index}.role`}
                      render={({ field }) => (
                        <FormItem className="grid gap-2">
                          <FormLabel htmlFor={founderFields[index]?.id}>
                            {founderFields.length > 1
                              ? `Co-Founder ${index + 1}`
                              : 'Founder'}{' '}
                            Role
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="CEO / CTO / COO / CMO ..."
                              type="text"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  {founderFields.length > 1 ? (
                    <button
                      onClick={() => removeFounder(index)}
                      className="pt-5 text-red-400 cursor-pointer hover:text-red-500"
                    >
                      <MinusCircleIcon size={20} />
                    </button>
                  ) : null}
                </div>
              ))
            : null}
          <Button onClick={handleAddFounder} variant={'outline'}>
            <PlusIcon /> Add Founder
          </Button>
          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full"
            // loading={loading}
            // onClick={form.handleSubmit(onSubmit)}
          >
            {loading ? 'Creating Profile ...' : 'Create Profile'}
          </Button>
        </form>
      </Form>
    </div>
  );
};
